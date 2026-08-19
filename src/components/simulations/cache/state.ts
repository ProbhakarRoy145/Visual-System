export type EvictionPolicy = "lru" | "lfu" | "fifo";

export type CacheEntry = {
  key: string;
  insertedAt: number;
  lastAccessedAt: number;
  hitCount: number;
};

export type CacheState = {
  capacity: number;
  policy: EvictionPolicy;
  ttlSeconds: number;
  requestsPerSecond: number;
  entries: CacheEntry[];
  hits: number;
  misses: number;
  isPlaying: boolean;
  speed: number;
};

export const KEY_POOL = Array.from({ length: 20 }, (_, index) => `user:${index + 1}`);

export const INITIAL_CACHE_STATE: CacheState = {
  capacity: 5,
  policy: "lru",
  ttlSeconds: 0,
  requestsPerSecond: 400,
  entries: [],
  hits: 0,
  misses: 0,
  isPlaying: true,
  speed: 1,
};
