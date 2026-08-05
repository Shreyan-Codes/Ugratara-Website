import { site } from "@/content/site";

/**
 * Transactional email.
 *
 * Uses the Resend REST API directly — one fetch call, no SDK dependency.
 * Missing configuration is a hard failure in production. `next dev` uses a
 * clearly logged simulation so developers can exercise the complete form flow
 * without sending real mail.
 */

interface SendArgs {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  idempotencyKey?: string;
}

export type EmailDeliveryResult =
  | { ok: true; mode: "provider"; id?: string }
  | { ok: true; mode: "development-simulation" }
  | { ok: false; reason: "not-configured" | "provider-rejected" | "provider-unavailable" };

export async function sendEmail({
  to,
  subject,
  html,
  text,
  replyTo,
  idempotencyKey,
}: SendArgs): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const configuredFrom = process.env.INQUIRY_FROM_EMAIL;

  if (!apiKey || !configuredFrom) {
    if (process.env.NODE_ENV !== "development") {
      console.error("[mail] Production email configuration is incomplete.", {
        hasApiKey: Boolean(apiKey),
        hasFromAddress: Boolean(configuredFrom),
      });
      return { ok: false, reason: "not-configured" };
    }

    console.info("[mail] Development simulation — no email was sent.", {
      to,
      subject,
    });
    return { ok: true, mode: "development-simulation" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: configuredFrom,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text,
        reply_to: replyTo,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error("[mail] Resend rejected the message", {
        status: response.status,
        body: (await response.text()).slice(0, 500),
      });
      return { ok: false, reason: "provider-rejected" };
    }

    const result = (await response.json().catch(() => ({}))) as { id?: string };
    return { ok: true, mode: "provider", id: result.id };
  } catch (error) {
    console.error("[mail] Transport error", error);
    return { ok: false, reason: "provider-unavailable" };
  } finally {
    clearTimeout(timeout);
  }
}

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layout(title: string, rows: string, footerNote?: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f2f0eb;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0a0b0c">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #e5e2db">
        <tr><td style="background:#0a0b0c;padding:22px 28px">
          <div style="color:#f2f0eb;font-size:15px;font-weight:700;letter-spacing:-0.02em">${escapeHtml(site.name)}</div>
          <div style="color:#c0602c;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;margin-top:5px">${escapeHtml(title)}</div>
        </td></tr>
        <tr><td style="padding:28px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6">${rows}</table>
        </td></tr>
        <tr><td style="padding:18px 28px;border-top:1px solid #e5e2db;font-size:12px;color:#6b7378">
          ${escapeHtml(footerNote ?? `Sent from ${site.url}`)}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:7px 0;width:40%;vertical-align:top;color:#6b7378;font-size:12px;text-transform:uppercase;letter-spacing:0.08em">${escapeHtml(label)}</td>
    <td style="padding:7px 0;vertical-align:top;color:#0a0b0c">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
  </tr>`;
}

export function notificationEmail(
  title: string,
  fields: { label: string; value: string }[],
  meta: { submittedAt: string; reference: string },
): { html: string; text: string } {
  const rows = fields.map((f) => row(f.label, f.value)).join("");
  const html = layout(
    title,
    rows,
    `Reference ${meta.reference} · Received ${meta.submittedAt}`,
  );
  const text = [
    `${site.name} — ${title}`,
    "",
    ...fields.map((f) => `${f.label}: ${f.value}`),
    "",
    `Reference: ${meta.reference}`,
    `Received: ${meta.submittedAt}`,
  ].join("\n");
  return { html, text };
}

export function acknowledgementEmail(
  recipientName: string,
  reference: string,
  intro: string,
): { html: string; text: string } {
  const body = `<tr><td style="padding-bottom:14px">Dear ${escapeHtml(recipientName)},</td></tr>
    <tr><td style="padding-bottom:14px">${escapeHtml(intro)}</td></tr>
    <tr><td style="padding-bottom:14px">Your reference is <strong>${escapeHtml(reference)}</strong>. Please quote it in any follow-up.</td></tr>
    <tr><td style="padding-bottom:14px">If your enquiry is urgent, call us on ${escapeHtml(site.contact.phoneDisplay)} during office hours (${escapeHtml(site.contact.hours)}).</td></tr>
    <tr><td style="padding-top:8px;color:#6b7378">${escapeHtml(site.name)}<br>${escapeHtml(site.tagline)}</td></tr>`;

  const html = layout("Acknowledgement", body, "This is an automated acknowledgement.");
  const text = [
    `Dear ${recipientName},`,
    "",
    intro,
    "",
    `Your reference is ${reference}. Please quote it in any follow-up.`,
    "",
    `If your enquiry is urgent, call ${site.contact.phoneDisplay} (${site.contact.hours}).`,
    "",
    site.name,
    site.tagline,
  ].join("\n");

  return { html, text };
}

/** Human-readable, sortable reference: UG-YYMMDD-XXXX. */
export function createReference(prefix = "UG"): string {
  const now = new Date();
  const stamp = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}
