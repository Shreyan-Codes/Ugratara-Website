/**
 * Fixed-window rate limiter.
 *
 * The in-memory implementation is correct for a single instance only. On Vercel
 * with multiple lambdas it degrades to per-instance limiting, which still blocks
 * naive floods but is not a guarantee. Set UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN to switch to the shared Redis window before taking
 * production traffic — see docs/SECURITY.md.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

/** Prevents unbounded growth on a long-lived instance. */
function sweep(now: number) {
  if (buckets.size < 5000) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

export async function rateLimit(
  identifier: string,
  { limit = 5, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {},
): Promise<RateLimitResult> {
  const now = Date.now();

  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redisResult = await redisFixedWindow(identifier, limit, windowMs, now);
    if (redisResult) return redisResult;
    // Fall through to in-memory if Redis is unreachable — fail closed on errors
    // would take the contact form down, which is a worse outcome than degraded
    // limiting. The failure is logged below.
  }

  sweep(now);
  const bucket = buckets.get(identifier);

  if (!bucket || bucket.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(identifier, { count: 1, resetAt });
    return { success: true, remaining: limit - 1, resetAt, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  const success = bucket.count <= limit;
  return {
    success,
    remaining: Math.max(0, limit - bucket.count),
    resetAt: bucket.resetAt,
    retryAfterSeconds: success ? 0 : Math.ceil((bucket.resetAt - now) / 1000),
  };
}

async function redisFixedWindow(
  identifier: string,
  limit: number,
  windowMs: number,
  now: number,
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const window = Math.floor(now / windowMs);
  const key = `ratelimit:${identifier}:${window}`;

  try {
    const incr = await fetch(`${url}/incr/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!incr.ok) throw new Error(`Upstash INCR failed: ${incr.status}`);
    const { result } = (await incr.json()) as { result: number };

    if (result === 1) {
      await fetch(
        `${url}/pexpire/${encodeURIComponent(key)}/${windowMs}`,
        { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" },
      );
    }

    const resetAt = (window + 1) * windowMs;
    const success = result <= limit;
    return {
      success,
      remaining: Math.max(0, limit - result),
      resetAt,
      retryAfterSeconds: success ? 0 : Math.ceil((resetAt - now) / 1000),
    };
  } catch (error) {
    console.error("[rate-limit] Redis unavailable, falling back to in-memory", error);
    return null;
  }
}

/**
 * Best-effort client identifier. `x-forwarded-for` is set by the platform proxy;
 * the leftmost entry is the client. Never trust it for authorisation.
 */
export function clientIdentifier(request: Request, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `${scope}:${ip}`;
}
