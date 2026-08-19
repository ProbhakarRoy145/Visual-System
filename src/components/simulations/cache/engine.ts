import type { CacheEntry, CacheState, EvictionPolicy } from "./state";
import { KEY_POOL } from "./state";

// Zipf-like weighting: earlier keys in the pool are requested far more often (hot keys).
export function pickRequestKey(randomValue = Math.random()): string {
  const weights = KEY_POOL.map((_, index) => 1 / (index + 1));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let cursor = randomValue * totalWeight;

  for (let index = 0; index < KEY_POOL.length; index += 1) {
    cursor -= weights[index];
    if (cursor <= 0) return KEY_POOL[index];
  }
  return KEY_POOL[KEY_POOL.length - 1];
}

function isExpired(entry: CacheEntry, now: number, ttlSeconds: number) {
  if (ttlSeconds <= 0) return false;
  return now - entry.insertedAt > ttlSeconds * 1000;
}

function evictOne(entries: CacheEntry[], policy: EvictionPolicy): CacheEntry[] {
  if (entries.length === 0) return entries;

  let victimIndex = 0;
  if (policy === "lru") {
    victimIndex = entries.reduce(
      (oldest, entry, index) =>
        entry.lastAccessedAt < entries[oldest].lastAccessedAt ? index : oldest,
      0,
    );
  } else if (policy === "lfu") {
    victimIndex = entries.reduce(
      (least, entry, index) => (entry.hitCount < entries[least].hitCount ? index : least),
      0,
    );
  } else {
    victimIndex = entries.reduce(
      (oldest, entry, index) => (entry.insertedAt < entries[oldest].insertedAt ? index : oldest),
      0,
    );
  }

  return entries.filter((_, index) => index !== victimIndex);
}

export function accessCache(
  state: CacheState,
  key: string,
  now = Date.now(),
): { entries: CacheEntry[]; hit: boolean } {
  const liveEntries = state.entries.filter(
    (entry) => !isExpired(entry, now, state.ttlSeconds),
  );
  const existing = liveEntries.find((entry) => entry.key === key);

  if (existing) {
    const entries = liveEntries.map((entry) =>
      entry.key === key
        ? { ...entry, lastAccessedAt: now, hitCount: entry.hitCount + 1 }
        : entry,
    );
    return { entries, hit: true };
  }

  const entries =
    liveEntries.length >= state.capacity
      ? evictOne(liveEntries, state.policy)
      : liveEntries;

  return {
    entries: [...entries, { key, insertedAt: now, lastAccessedAt: now, hitCount: 1 }],
    hit: false,
  };
}

export function calculateCacheMetrics(state: CacheState) {
  const totalRequests = state.hits + state.misses;
  const hitRate = totalRequests === 0 ? 0 : (state.hits / totalRequests) * 100;
  const averageLatency = Math.round(4 + (1 - hitRate / 100) * 42);

  return {
    totalRequests,
    hitRate: Math.round(hitRate * 10) / 10,
    averageLatency,
    throughput: state.requestsPerSecond,
  };
}
