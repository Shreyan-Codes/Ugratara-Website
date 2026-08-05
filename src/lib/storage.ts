/**
 * Submission persistence.
 *
 * Writes each enquiry to Supabase/Postgres when configured. Missing production
 * configuration and provider failures are explicit errors. `next dev` may use
 * the documented metadata-only simulation below so the UI remains testable.
 *
 * The DDL for the `submissions` table is in docs/DEPLOYMENT.md. Note the service
 * role key is server-only — it must never be exposed to the browser, and the
 * table must have row-level security enabled with no anonymous policy.
 */

export interface SubmissionRecord {
  type: "project" | "general" | "supplier" | "career";
  reference: string;
  submittedAt: string;
  payload: Record<string, unknown>;
  /** File metadata only. The uploaded bytes are not retained by this module. */
  attachmentMetadata?: { name: string; size: number; type: string };
}

/** Fields that must never reach logs in plain text. */
const SENSITIVE_KEYS = new Set(["email", "phone"]);

export type StorageResult =
  | { ok: true; mode: "database" }
  | { ok: true; mode: "development-simulation" }
  | { ok: false; reason: "not-configured" | "provider-rejected" | "provider-unavailable" };

export async function persistSubmission(record: SubmissionRecord): Promise<StorageResult> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    if (process.env.NODE_ENV !== "development") {
      console.error("[storage] Production database configuration is incomplete.", {
        hasUrl: Boolean(url),
        hasServiceRoleKey: Boolean(key),
      });
      return { ok: false, reason: "not-configured" };
    }

    console.info("[storage] Development simulation — submission was not persisted.", {
      type: record.type,
      reference: record.reference,
      submittedAt: record.submittedAt,
      hasAttachmentMetadata: Boolean(record.attachmentMetadata),
      payloadKeys: Object.keys(record.payload).filter((key) => !SENSITIVE_KEYS.has(key)),
    });
    return { ok: true, mode: "development-simulation" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/submissions`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        type: record.type,
        reference: record.reference,
        submitted_at: record.submittedAt,
        payload: record.payload,
        // Preserve the existing database column name while being explicit in
        // application code that this value never contains file bytes.
        attachment: record.attachmentMetadata ?? null,
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      const responseBody = (await response.text()).slice(0, 500);
      console.error("[storage] Insert rejected", {
        status: response.status,
        reference: record.reference,
        body: responseBody,
      });
      return { ok: false, reason: "provider-rejected" };
    }
    return { ok: true, mode: "database" };
  } catch (error) {
    console.error("[storage] Insert failed", { reference: record.reference, error });
    return { ok: false, reason: "provider-unavailable" };
  } finally {
    clearTimeout(timeout);
  }
}
