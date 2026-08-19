import { systemDesignAnimations } from "./concept-animations/system-design";
import { aiMlAnimations } from "./concept-animations/ai-ml";

type ConceptAnimationProps = {
  slug: string;
  title: string;
  summary: string;
  concepts: string[];
};

const ALL: Record<string, { tag: string; scene: React.ReactNode; caption: string }> = {
  ...systemDesignAnimations,
  ...aiMlAnimations,
};

export function ConceptAnimation({ slug, title, summary, concepts }: ConceptAnimationProps) {
  const anim = ALL[slug];
  if (!anim) return null;

  return (
    <section className="concept-anim">
      <div className="concept-anim-stage" aria-hidden="true">
        {anim.scene}
      </div>
      <div className="concept-anim-copy">
        <span className="concept-anim-tag">{anim.tag}</span>
        <h2>{title}</h2>
        <p>{summary}</p>
        <p style={{ color: "var(--faint)", fontSize: 13 }}>{anim.caption}</p>
        <p style={{ fontSize: 12, color: "var(--faint)" }}>
          <strong style={{ color: "var(--muted)" }}>Key concepts: </strong>
          {concepts.join(" · ")}
        </p>
      </div>
    </section>
  );
}
