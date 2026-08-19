import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import type { LessonMeta, Track } from "@/lib/lessons";

type TrackLessonListProps = {
  track: Track;
  lessons: LessonMeta[];
};

export function TrackLessonList({ track, lessons }: TrackLessonListProps) {
  return (
    <div className="lesson-card-grid">
      {lessons.map((lesson, index) => {
        const isAvailable = lesson.status === "available";
        const cardBody = (
          <>
            <span className="lesson-card-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{lesson.title}</h3>
            <p>{lesson.summary}</p>
            <div className="lesson-card-meta">
              <span>{lesson.difficulty}</span>
              <span>{lesson.estimatedMinutes} min</span>
            </div>
            <span className="lesson-card-cta">
              {isAvailable ? (
                <>
                  Start lesson <ArrowRight size={14} />
                </>
              ) : (
                <>
                  <Lock size={13} /> Coming soon
                </>
              )}
            </span>
          </>
        );

        return isAvailable ? (
          <Link
            key={lesson.slug}
            href={`/courses/${track}/${lesson.slug}`}
            className="lesson-card available"
          >
            {cardBody}
          </Link>
        ) : (
          <div key={lesson.slug} className="lesson-card locked" aria-disabled="true">
            {cardBody}
          </div>
        );
      })}
    </div>
  );
}
