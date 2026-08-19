"use client";

import dynamic from "next/dynamic";

const LinearRegressionSimulator = dynamic(
  () =>
    import("./LinearRegressionSimulator").then(
      (module) => module.LinearRegressionSimulator,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="simulator-loading" role="status">
        Loading simulator…
      </div>
    ),
  },
);

export function LazyLinearRegressionSimulator() {
  return <LinearRegressionSimulator />;
}
