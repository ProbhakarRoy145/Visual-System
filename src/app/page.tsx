import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { TRACKS, getLessonsByTrack } from "@/lib/lessons";

export default function Home() {
  return (
    <main>
      <section className="lesson-header" id="lesson">
        <div className="breadcrumb">SystemsLab</div>
        <div className="lesson-title-row">
          <div>
            <span className="lesson-index">System Design + AI/ML · Visual learning</span>
            <h1>
              Learn distributed systems,
              <br />
              <em>made visible.</em>
            </h1>
          </div>
          <p>
            Deep explanations paired with live, interactive simulations. Push
            traffic past its limit, fail a server, and watch the system
            recover in real time.
          </p>
        </div>

        <div className="hero-actions">
          <Link className="quiz-submit" href="/courses/system-design/load-balancer">
            Try the Load Balancer simulator <ArrowRight size={15} />
          </Link>
          <Link className="quiz-submit quiet-button" href="/courses">
            Browse all courses <ChevronRight size={15} />
          </Link>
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
