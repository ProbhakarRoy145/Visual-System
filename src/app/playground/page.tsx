import { LazyArchitecturePlayground } from "@/components/playground/LazyArchitecturePlayground";

export const metadata = { title: "Architecture Playground · SystemsLab" };

export default function PlaygroundPage() {
  return (
    <main>
      <section className="lesson-header">
        <div className="breadcrumb">Playground</div>
        <div className="lesson-title-row">
          <div>
            <span className="lesson-index">Drag-and-drop · Heuristic AI review</span>
            <h1>Design a system, get feedback.</h1>
          </div>
          <p>
            Drag components onto the canvas, connect them, then run a review
            to see a scalability, reliability, and cost score with concrete
            recommendations.
          </p>
        </div>
      </section>

      <section className="workspace-wrap">
        <LazyArchitecturePlayground />
      </section>
    </main>
  );
}
