import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRACKS, getLessonsByTrack } from "@/lib/lessons";

export const metadata = { title: "Courses · SystemsLab" };

export default function CoursesPage() {
  return (
    <main>
      <section className="lesson-header">
        <div className="breadcrumb">Courses</div>
        <div className="lesson-title-row">
          <div>
            <span className="lesson-index">2 tracks · 10 lessons</span>
            <h1>
              Pick a track,<br /><em>start building intuition.</em>
            </h1>
          </div>
          <p>
            Every lesson pairs a real-world explanation with a live,
            interactive simulation you can break and repair.
          </p>
        </div>

        <div className="track-grid">
          {TRACKS.map((track) => {
            const lessons = getLessonsByTrack(track.id);
            const availableCount = lessons.filter(
              (lesson) => lesson.status === "available",
            ).length;

            return (
              <Link key={track.id} href={`/courses/${track.id}`} className="track-card">
                <h2>{track.label}</h2>
                <p>{track.description}</p>
                <span>
                  {availableCount}/{lessons.length} lessons live <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
