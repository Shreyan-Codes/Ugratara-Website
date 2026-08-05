/**
 * Cloudflare Turnstile verification.
 *
 * Turnstile is optional only when both client and server keys are absent. When
 * configured, tokens are validated server-side, including their form action.
 * Provider errors fail closed so an outage cannot silently disable protection.
 */
export type TurnstileResult =
  | { ok: true; mode: "disabled" | "verified" }
  | { ok: false; reason: "misconfigured" | "invalid" | "provider-unavailable" };

export async function verifyTurnstile(
  token: unknown,
  request: Request,
  expectedAction: string,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  if (!secret && !siteKey) return { ok: true, mode: "disabled" };
  if (!secret || !siteKey) {
    console.error("[spam] Turnstile configuration is incomplete.", {
      hasSecret: Boolean(secret),
      hasSiteKey: Boolean(siteKey),
    });
    return { ok: false, reason: "misconfigured" };
  }

  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: "invalid" };
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error("[spam] Turnstile Siteverify returned a provider error.", {
        status: response.status,
      });
      return { ok: false, reason: "provider-unavailable" };
    }

    const result = (await response.json()) as {
      success: boolean;
      action?: string;
      "error-codes"?: string[];
    };

    if (!result.success || result.action !== expectedAction) {
      console.warn("[spam] Turnstile rejected a token.", {
        expectedAction,
        receivedAction: result.action,
        errorCodes: result["error-codes"],
      });
      return { ok: false, reason: "invalid" };
    }

    return { ok: true, mode: "verified" };
  } catch (error) {
    console.error("[spam] Turnstile verification error", error);
    return { ok: false, reason: "provider-unavailable" };
  } finally {
    clearTimeout(timeout);
  }
}
