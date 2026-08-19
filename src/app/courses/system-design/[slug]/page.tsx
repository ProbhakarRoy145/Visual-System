import { notFound } from "next/navigation";
import fs from "node:fs/promises";
import path from "node:path";
import { MDXRemote } from "next-mdx-remote/rsc";
import { LessonHero, NextLessonNav } from "@/components/lesson/LessonLayout";
import { QuizPanel } from "@/components/lesson/QuizPanel";
import { LazyLoadBalancerSimulator } from "@/components/simulations/load-balancer/LazyLoadBalancerSimulator";
import { LazyCacheSimulator } from "@/components/simulations/cache/LazyCacheSimulator";
import { ConceptAnimation } from "@/components/animation/ConceptAnimation";
import {
  getAdjacentLesson,
  getLessonBySlug,
  getLessonsByTrack,
} from "@/lib/lessons";

const TRACK = "system-design" as const;
const TRACK_LABEL = "System Design";

const SIMULATORS: Record<string, () => React.ReactNode> = {
  "load-balancer": () => <LazyLoadBalancerSimulator />,
  caching: () => <LazyCacheSimulator />,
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

export default async function SystemDesignLessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(TRACK, slug);
  if (!lesson) notFound();

  const nextLesson = getAdjacentLesson(TRACK, slug);
  const isAvailable = lesson.status === "available";
  const mdxSource = isAvailable
    ? await fs.readFile(
        path.join(process.cwd(), "src/content/system-design", `${slug}.mdx`),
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
          <p>This simulator is still being built. It will cover:</p>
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
