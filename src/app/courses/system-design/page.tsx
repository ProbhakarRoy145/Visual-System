import { Sidebar } from "@/components/layout/Sidebar";
import { TrackLessonList } from "@/components/course/TrackLessonList";
import { getLessonsByTrack } from "@/lib/lessons";

export const metadata = { title: "System Design · SystemsLab" };

export default function SystemDesignTrackPage() {
  const lessons = getLessonsByTrack("system-design");

  return (
    <main>
      <section className="lesson-header">
        <div className="breadcrumb">Courses</div>
        <div className="lesson-title-row">
          <div>
            <span className="lesson-index">
              {lessons.length} lessons · Beginner to advanced
            </span>
            <h1>System Design.</h1>
          </div>
          <p>Learn distributed systems by watching traffic move through them.</p>
        </div>
      </section>

      <div className="course-layout">
        <Sidebar track="system-design" trackLabel="System Design" lessons={lessons} />
        <TrackLessonList track="system-design" lessons={lessons} />
      </div>
    </main>
  );
}
