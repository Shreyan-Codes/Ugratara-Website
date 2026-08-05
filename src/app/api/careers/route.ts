import { NextResponse } from "next/server";
import { ALLOWED_UPLOAD_TYPES, MAX_UPLOAD_BYTES, careerApplicationSchema } from "@/lib/schemas";
import { clientIdentifier, rateLimit } from "@/lib/rate-limit";
import { acknowledgementEmail, createReference, notificationEmail, sendEmail } from "@/lib/mail";
import { verifyTurnstile } from "@/lib/spam";
import { persistSubmission } from "@/lib/storage";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CV_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(request: Request) {
  const limit = await rateLimit(clientIdentifier(request, "careers"), {
    limit: 4,
    windowMs: 10 * 60_000,
  });

  if (!limit.success) {
    return NextResponse.json(
      { message: "Too many applications from this network. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let raw: Record<string, unknown> = {};
  let cv: File | null = null;

  try {
    const form = await request.formData();
    for (const [key, value] of form.entries()) {
      if (value instanceof File) {
        if (key === "cv" && value.size > 0) cv = value;
        continue;
      }
      raw[key] = value;
    }
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  if (raw.consent === "true" || raw.consent === "on") raw.consent = true;

  const turnstile = await verifyTurnstile(
    raw.turnstileToken,
    request,
    "career_application",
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

  const parsed = careerApplicationSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Some fields need attention.", errors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  if (cv) {
    if (cv.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ message: "CV exceeds the 10 MB limit." }, { status: 413 });
    }
    if (!CV_TYPES.has(cv.type) || !ALLOWED_UPLOAD_TYPES.includes(cv.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
      return NextResponse.json(
        { message: "CV must be a PDF or Word document." },
        { status: 415 },
      );
    }
  }

  const data = parsed.data;
  const reference = createReference("UG-CAR");
  const submittedAt = new Date().toISOString();

  const storage = await persistSubmission({
    type: "career",
    reference,
    submittedAt,
    payload: data,
    attachmentMetadata: cv ? { name: cv.name, size: cv.size, type: cv.type } : undefined,
  });

  if (!storage.ok) {
    return NextResponse.json(
      {
        message:
          "We could not securely record your application, so it has not been confirmed. Please try again later or contact the careers team directly.",
      },
      { status: 503 },
    );
  }

  const fields = [
    { label: "Name", value: data.name },
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone },
    { label: "Position", value: data.position },
    { label: "Experience", value: `${data.experienceYears} years` },
    { label: "Qualification", value: data.qualification },
    { label: "Covering note", value: data.message },
    {
      label: "CV",
      value: cv
        ? `${cv.name} (${Math.round(cv.size / 1024)} KB) — metadata only; file content was not retained or attached`
        : "Not attached",
    },
  ];

  const notification = notificationEmail("New career application", fields, {
    submittedAt,
    reference,
  });

  const notificationDelivery = await sendEmail({
    to: process.env.CAREERS_TO_EMAIL ?? site.contact.careersEmail,
    subject: `Application: ${data.position} — ${reference}`,
    html: notification.html,
    text: notification.text,
    replyTo: data.email,
    idempotencyKey: `${reference}-internal`,
  });

  if (!notificationDelivery.ok) {
    return NextResponse.json(
      {
        reference,
        message:
          storage.mode === "database"
            ? `Your application was recorded under ${reference}, but the careers notification failed. Please do not resubmit immediately; contact the office and quote this reference.`
            : "The development application could not complete its configured email delivery.",
      },
      { status: 502 },
    );
  }

  const ack = acknowledgementEmail(
    data.name,
    reference,
    `Thank you for applying to Ugratara Infrastructure. We review every application and will contact you if your experience matches the role. Shortlisting usually takes two to three weeks.${
      cv
        ? " The selected CV's name, type and size were recorded, but its contents were not retained. The careers team may ask for a secure copy."
        : ""
    }`,
  );

  const acknowledgementDelivery = await sendEmail({
    to: data.email,
    subject: `We have received your application — ${reference}`,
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
            ? `Your application reached the careers team under ${reference}, but the acknowledgement email could not be delivered. Keep this reference and do not resubmit.`
            : "The development application could not complete its configured acknowledgement delivery.",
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
      cvStored: false,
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
