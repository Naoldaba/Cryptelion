import NodeCache from 'node-cache';
import { env } from '../config/env';

const cache = new NodeCache({
  stdTTL: env.cacheTtlSeconds,
  checkperiod: Math.max(30, Math.floor(env.cacheTtlSeconds / 2)),
  useClones: false,
});

/**
 * Return a cached value for `key`, or compute it with `producer`, store it, and
 * return it. Concurrent callers for the same key reuse the same in-flight promise.
 */
const inFlight = new Map<string, Promise<unknown>>();

export async function cached<T>(
  key: string,
  producer: () => Promise<T>,
  ttlSeconds?: number,
): Promise<T> {
  const hit = cache.get<T>(key);
  if (hit !== undefined) return hit;

  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const promise = (async () => {
    try {
      const value = await producer();
      cache.set(key, value, ttlSeconds ?? env.cacheTtlSeconds);
      return value;
    } finally {
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, promise);
  return promise;
}

export { cache };
