"use client";

import dynamic from "next/dynamic";

const LoadBalancerSimulator = dynamic(
  () =>
    import("./LoadBalancerSimulator").then((module) => module.LoadBalancerSimulator),
  {
    ssr: false,
    loading: () => (
      <div className="simulator-loading" role="status">
        Loading simulator…
      </div>
    ),
  },
);

export function LazyLoadBalancerSimulator() {
  return <LoadBalancerSimulator />;
}
