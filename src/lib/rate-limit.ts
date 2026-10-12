/**
 * A small in-memory limiter: at most `limit` requests per `windowMs` per key.
 *
 * It lives in the memory of one server process, which is right for a single
 * Node server. On serverless hosting each instance keeps its own count, so it
 * slows abuse down rather than stopping it; pair it with the host's own rate
 * limiting or a shared store if enquiry spam becomes a problem.
 */
const hits = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function rateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const oldest = recent[0] ?? now;
    return { allowed: false, retryAfterSeconds: Math.ceil((oldest + windowMs - now) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > MAX_KEYS) {
    for (const [storedKey, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(storedKey);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
