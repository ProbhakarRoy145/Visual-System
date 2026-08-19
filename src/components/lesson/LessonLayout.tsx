import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LessonMeta, Track } from "@/lib/lessons";

type LessonHeroProps = {
  track: Track;
  trackLabel: string;
  lesson: LessonMeta;
};

export function LessonHero({ track, trackLabel, lesson }: LessonHeroProps) {
  return (
    <section className="lesson-header">
      <div className="breadcrumb">
        <Link href={`/courses/${track}`}>{trackLabel}</Link>
        <ChevronRight size={14} />
        {lesson.title}
      </div>
      <div className="lesson-title-row">
        <div>
          <span className="lesson-index">
            {lesson.difficulty} · {lesson.estimatedMinutes} min
          </span>
          <h1>{lesson.title}</h1>
        </div>
        <p>{lesson.summary}</p>
      </div>
    </section>
  );
}

type NextLessonNavProps = {
  track: Track;
  nextLesson: LessonMeta;
};

export function NextLessonNav({ track, nextLesson }: NextLessonNavProps) {
  return (
    <div className="next-lesson">
      <span>Next lesson</span>
      <Link href={`/courses/${track}/${nextLesson.slug}`}>
        {nextLesson.title} <ChevronRight size={15} />
      </Link>
    </div>
  );
}
