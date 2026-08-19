import { notFound } from "next/navigation";
import fs from "node:fs/promises";
import path from "node:path";
import { MDXRemote } from "next-mdx-remote/rsc";
import { LessonHero, NextLessonNav } from "@/components/lesson/LessonLayout";
import { QuizPanel } from "@/components/lesson/QuizPanel";
import { LazyLinearRegressionSimulator } from "@/components/simulations/linear-regression/LazyLinearRegressionSimulator";
import { ConceptAnimation } from "@/components/animation/ConceptAnimation";
import { getAdjacentLesson, getLessonBySlug, getLessonsByTrack } from "@/lib/lessons";

const TRACK = "ai-ml" as const;
const TRACK_LABEL = "AI / ML";

const SIMULATORS: Record<string, () => React.ReactNode> = {
  "linear-regression": () => <LazyLinearRegressionSimulator />,
};

export function generateStaticParams() {
  return getLessonsByTrack(TRACK).map((lesson) => ({ slug: lesson.slug }));
}

type LessonPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(TRACK, slug);
  return { title: lesson ? `${lesson.title} · SystemsLab` : "Lesson · SystemsLab" };
}

export default async function AiMlLessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(TRACK, slug);
  if (!lesson) notFound();

  const nextLesson = getAdjacentLesson(TRACK, slug);
  const isAvailable = lesson.status === "available";
  const mdxSource = isAvailable
    ? await fs.readFile(
        path.join(process.cwd(), "src/content/ai-ml", `${slug}.mdx`),
        "utf8",
      )
    : null;

  return (
    <main>
      <LessonHero track={TRACK} trackLabel={TRACK_LABEL} lesson={lesson} />

      {isAvailable ? (
        <>
          {SIMULATORS[slug] ? (
            <section className="workspace-wrap">{SIMULATORS[slug]!()}</section>
          ) : (
            <section className="workspace-wrap">
              <ConceptAnimation
                slug={slug}
                title={lesson.title}
                summary={lesson.summary}
                concepts={lesson.concepts}
              />
            </section>
          )}
          <article className="lesson-article">
            {mdxSource && <MDXRemote source={mdxSource} />}
          </article>
          {lesson.quiz.length > 0 && (
            <div className="lesson-article">
              <QuizPanel questions={lesson.quiz} />
            </div>
          )}
        </>
      ) : (
        <section className="coming-soon-panel">
          <p>This visualizer is still being built. It will cover:</p>
          <ul>
            {lesson.concepts.map((concept) => (
              <li key={concept}>{concept}</li>
            ))}
          </ul>
        </section>
      )}

      {nextLesson && (
        <div className="lesson-article">
          <NextLessonNav track={TRACK} nextLesson={nextLesson} />
        </div>
      )}
    </main>
  );
}
