interface Bucket {
  count: number;
  resetAt: number;
}

const MAX_TRACKED_KEYS = 5000;

/**
 * Fixed-window counter kept in memory. Each server instance has its own, so on
 * Vercel this is a second layer: the shared limit is the Firewall rule
 * described in README.md.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>();

  /** Counts one hit. Returns 0 if allowed, or the seconds left to wait. */
  return function hit(key: string, now = Date.now()): number {
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      if (buckets.size >= MAX_TRACKED_KEYS) {
        for (const [oldKey, old] of buckets) {
          if (old.resetAt <= now) buckets.delete(oldKey);
        }
        // Still full of live entries: drop the oldest so memory stays bounded.
        if (buckets.size >= MAX_TRACKED_KEYS) {
          const oldest = buckets.keys().next().value;
          if (oldest !== undefined) buckets.delete(oldest);
        }
      }
      buckets.delete(key);
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return 0;
    }

    if (bucket.count >= limit) return Math.ceil((bucket.resetAt - now) / 1000);
    bucket.count += 1;
    return 0;
  };
}
