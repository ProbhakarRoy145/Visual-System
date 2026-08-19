import Link from "next/link";
import { CheckCircle2, CircleDashed, LockKeyhole } from "lucide-react";
import type { LessonMeta, Track } from "@/lib/lessons";

type SidebarProps = {
  track: Track;
  trackLabel: string;
  lessons: LessonMeta[];
  activeSlug?: string;
};

export function Sidebar({ track, trackLabel, lessons, activeSlug }: SidebarProps) {
  return (
    <aside className="course-sidebar" aria-label={`${trackLabel} lesson navigation`}>
      <span className="eyebrow">{trackLabel} track</span>
      <ul className="lesson-nav-list">
        {lessons.map((lesson, index) => {
          const isActive = lesson.slug === activeSlug;
          const isAvailable = lesson.status === "available";
          const Icon = isActive
            ? CheckCircle2
            : isAvailable
              ? CircleDashed
              : LockKeyhole;

          return (
            <li key={lesson.slug}>
              <Link
                href={`/courses/${track}/${lesson.slug}`}
                className={isActive ? "active" : undefined}
                aria-disabled={!isAvailable}
              >
                <Icon size={15} />
                <span>
                  {String(index + 1).padStart(2, "0")}. {lesson.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
