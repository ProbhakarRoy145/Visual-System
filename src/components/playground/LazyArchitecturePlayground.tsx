"use client";

import dynamic from "next/dynamic";

const ArchitecturePlayground = dynamic(
  () =>
    import("./ArchitecturePlayground").then((module) => module.ArchitecturePlayground),
  {
    ssr: false,
    loading: () => (
      <div className="simulator-loading" role="status">
        Loading playground…
      </div>
    ),
  },
);

export function LazyArchitecturePlayground() {
  return <ArchitecturePlayground />;
}
