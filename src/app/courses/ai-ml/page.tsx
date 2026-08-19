import { Sidebar } from "@/components/layout/Sidebar";
import { TrackLessonList } from "@/components/course/TrackLessonList";
import { getLessonsByTrack } from "@/lib/lessons";

export const metadata = { title: "AI / ML · SystemsLab" };

export default function AiMlTrackPage() {
  const lessons = getLessonsByTrack("ai-ml");

  return (
    <main>
      <section className="lesson-header">
        <div className="breadcrumb">Courses</div>
        <div className="lesson-title-row">
          <div>
            <span className="lesson-index">
              {lessons.length} lessons · Beginner to advanced
            </span>
            <h1>AI / ML.</h1>
          </div>
          <p>Learn machine learning by watching gradients, weights, and attention move.</p>
        </div>
      </section>

      <div className="course-layout">
        <Sidebar track="ai-ml" trackLabel="AI / ML" lessons={lessons} />
        <TrackLessonList track="ai-ml" lessons={lessons} />
      </div>
    </main>
  );
}
