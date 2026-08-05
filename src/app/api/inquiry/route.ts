import { NextResponse } from "next/server";
import {
  ALLOWED_UPLOAD_TYPES,
  MAX_UPLOAD_BYTES,
  generalInquirySchema,
  projectInquirySchema,
  supplierSchema,
} from "@/lib/schemas";
import { clientIdentifier, rateLimit } from "@/lib/rate-limit";
import { acknowledgementEmail, createReference, notificationEmail, sendEmail } from "@/lib/mail";
import { verifyTurnstile } from "@/lib/spam";
import { persistSubmission } from "@/lib/storage";
import { site } from "@/content/site";

export const runtime = "nodejs";
/** Never cached — this handler only ever mutates. */
export const dynamic = "force-dynamic";

type FormType = "project" | "general" | "supplier";

const turnstileActions: Record<FormType, string> = {
  project: "project_inquiry",
  general: "general_inquiry",
  supplier: "supplier_registration",
};

export async function POST(request: Request) {
  // 1 — Rate limit before doing any work.
  const limit = await rateLimit(clientIdentifier(request, "inquiry"), {
    limit: 5,
    windowMs: 10 * 60_000,
  });

  if (!limit.success) {
    return NextResponse.json(
      { message: "Too many submissions from this network. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  // 2 — Parse. The project form posts multipart (it can carry a file); the
  //     shorter forms post JSON.
  const contentType = request.headers.get("content-type") ?? "";
  let raw: Record<string, unknown> = {};
  let attachment: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      for (const [key, value] of form.entries()) {
        if (value instanceof File) {
          if (key === "attachment" && value.size > 0) attachment = value;
          continue;
        }
        raw[key] = value;
      }
    } else {
      raw = (await request.json()) as Record<string, unknown>;
    }
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  // Checkbox values arrive as strings from FormData.
  if (raw.consent === "true") raw.consent = true;
  if (raw.consent === "on") raw.consent = true;

  const formType: FormType =
    raw.formType === "general" ? "general" : raw.formType === "supplier" ? "supplier" : "project";

  // 3 — Spam protection: honeypot is enforced by the schema; Turnstile (when
  //     configured) is verified server-side.
  const turnstile = await verifyTurnstile(
    raw.turnstileToken,
    request,
    turnstileActions[formType],
  );
  if (!turnstile.ok) {
    const unavailable = turnstile.reason !== "invalid";
    return NextResponse.json(
      {
        message: unavailable
          ? "Security verification is temporarily unavailable. Please reload the page and try again later."
          : "Security verification expired or failed. Please complete it again.",
      },
      { status: unavailable ? 503 : 400 },
    );
  }

  // 4 — Validate.
  const schema =
    formType === "general"
      ? generalInquirySchema
      : formType === "supplier"
        ? supplierSchema
        : projectInquirySchema;

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Some fields need attention.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // 5 — Validate the upload server-side. The client checks are a convenience.
  if (attachment) {
    if (attachment.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ message: "Attachment exceeds the 10 MB limit." }, { status: 413 });
    }
    if (!ALLOWED_UPLOAD_TYPES.includes(attachment.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
      return NextResponse.json({ message: "Attachment file type is not accepted." }, { status: 415 });
    }
  }

  const data = parsed.data as Record<string, unknown>;
  const reference = createReference(
    formType === "supplier" ? "UG-SUP" : formType === "general" ? "UG-GEN" : "UG-PRJ",
  );
  const submittedAt = new Date().toISOString();

  // 6 — Persist before notifying anyone. Production never reports success if
  //     the durable record could not be created.
  const storage = await persistSubmission({
    type: formType,
    reference,
    submittedAt,
    payload: data,
    attachmentMetadata: attachment
      ? { name: attachment.name, size: attachment.size, type: attachment.type }
      : undefined,
  });

  if (!storage.ok) {
    return NextResponse.json(
      {
        message:
          "We could not securely record your submission, so it has not been confirmed. Please try again later or contact the office directly.",
      },
      { status: 503 },
    );
  }

  // 7 — Notify internally.
  const labels: Record<string, string> = {
    name: "Name",
    organisation: "Organisation",
    companyName: "Company",
    contactName: "Contact",
    jobTitle: "Job title",
    email: "Email",
    phone: "Phone",
    projectType: "Project type",
    projectLocation: "Location",
    budgetRange: "Budget range",
    expectedStart: "Expected start",
    requiredService: "Required service",
    description: "Description",
    contactPreference: "Preferred contact",
    subject: "Subject",
    message: "Message",
    registrationNumber: "Registration no.",
    categories: "Categories",
    capability: "Capability",
  };

  const fields = Object.entries(data)
    .filter(([key]) => labels[key] !== undefined)
    .map(([key, value]) => ({
      label: labels[key],
      value: Array.isArray(value) ? value.join(", ") : String(value),
    }));

  if (attachment) {
    fields.push({
      label: "Attachment metadata",
      value: `${attachment.name} (${Math.round(attachment.size / 1024)} KB) — file content was not retained or attached; request a secure download link from the sender`,
    });
  }

  const titles: Record<FormType, string> = {
    project: "New project enquiry",
    general: "New general enquiry",
    supplier: "New supplier registration",
  };

  const recipients: Record<FormType, string> = {
    project: process.env.INQUIRY_TO_EMAIL ?? site.contact.projectsEmail,
    general: process.env.INQUIRY_TO_EMAIL ?? site.contact.generalEmail,
    supplier: site.contact.supplierEmail,
  };

  const notification = notificationEmail(titles[formType], fields, { submittedAt, reference });

  const contactEmail = String(data.email ?? "");
  const contactName = String(data.name ?? data.contactName ?? "there");

  const notificationDelivery = await sendEmail({
    to: recipients[formType],
    subject: `${titles[formType]} — ${reference}`,
    html: notification.html,
    text: notification.text,
    replyTo: contactEmail || undefined,
    idempotencyKey: `${reference}-internal`,
  });

  if (!notificationDelivery.ok) {
    return NextResponse.json(
      {
        reference,
        message:
          storage.mode === "database"
            ? `Your details were recorded under ${reference}, but the team notification failed. Please do not resubmit immediately; contact the office and quote this reference.`
            : "The development submission could not complete its configured email delivery.",
      },
      { status: 502 },
    );
  }

  // 8 — Acknowledge to the sender.
  const intros: Record<FormType, string> = {
    project:
      "Thank you for your project enquiry. Our team is reviewing the details and will respond within two working days.",
    general: "Thank you for contacting Ugratara Infrastructure. We will respond within two working days.",
    supplier:
      "Thank you for registering as a supplier. Our procurement team reviews new registrations monthly and will contact you if there is a fit with upcoming packages.",
  };

  const attachmentNotice = attachment
    ? " The selected file's name, type and size were recorded, but its contents were not retained. Send a secure download link if the team requests the document."
    : "";
  const ack = acknowledgementEmail(
    contactName,
    reference,
    `${intros[formType]}${attachmentNotice}`,
  );
  const acknowledgementDelivery = await sendEmail({
    to: contactEmail,
    subject: `We have received your enquiry — ${reference}`,
    html: ack.html,
    text: ack.text,
    idempotencyKey: `${reference}-acknowledgement`,
  });

  if (!acknowledgementDelivery.ok) {
    return NextResponse.json(
      {
        reference,
        message:
          storage.mode === "database"
            ? `Your submission reached the team under ${reference}, but the acknowledgement email could not be delivered. Keep this reference and do not resubmit.`
            : "The development submission could not complete its configured acknowledgement delivery.",
      },
      { status: 502 },
    );
  }

  const developmentFallback =
    storage.mode === "development-simulation" ||
    notificationDelivery.mode === "development-simulation" ||
    acknowledgementDelivery.mode === "development-simulation";

  return NextResponse.json(
    {
      ok: true,
      reference,
      mode: developmentFallback ? "development-simulation" : "production",
      attachmentStored: false,
    },
    { status: 201 },
  );
}

export async function GET() {
  return NextResponse.json(
    { message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
