const store = new Map();

/**
 * Extracts the best client IP string from Next.js request headers.
 */
export function getClientIp(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * Sliding-window in-memory rate limiter keyed by namespace + identifier.
 * Note: In serverless environments each warm instance maintains its own window;
 * pair with Vercel Firewall WAF rules for edge-level enforcement.
 */
export function checkRateLimit(key, { windowMs = 60_000, maxRequests = 10 } = {}) {
  const now = Date.now();
  const existing = store.get(key) || [];
  const active = existing.filter((ts) => now - ts < windowMs);

  if (active.length >= maxRequests) {
    store.set(key, active);
    return { allowed: false, remaining: 0 };
  }

  active.push(now);
  store.set(key, active);

  // Prevent unbounded growth across long-lived warm instances
  if (store.size > 5000) {
    for (const [k, timestamps] of store.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) store.delete(k);
      else store.set(k, fresh);
    }
  }

  return { allowed: true, remaining: maxRequests - active.length };
}
