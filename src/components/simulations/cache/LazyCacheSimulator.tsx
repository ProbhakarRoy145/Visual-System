"use client";

import dynamic from "next/dynamic";

const CacheSimulator = dynamic(
  () => import("./CacheSimulator").then((module) => module.CacheSimulator),
  {
    ssr: false,
    loading: () => (
      <div className="simulator-loading" role="status">
        Loading simulator…
      </div>
    ),
  },
);

export function LazyCacheSimulator() {
  return <CacheSimulator />;
}
