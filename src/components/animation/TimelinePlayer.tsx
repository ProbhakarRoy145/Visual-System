"use client";

import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";

export type TimelineStep = {
  id: string;
  eyebrow: string;
  title: string;
  explanation: string;
};

type TimelinePlayerProps = {
  steps: TimelineStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  onStepChange: (step: number) => void;
  onPlayingChange: (isPlaying: boolean) => void;
  onSpeedChange: (speed: number) => void;
};

export function TimelinePlayer({
  steps,
  currentStep,
  isPlaying,
  speed,
  onStepChange,
  onPlayingChange,
  onSpeedChange,
}: TimelinePlayerProps) {
  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  function moveTo(stepIndex: number) {
    onStepChange(Math.min(Math.max(stepIndex, 0), steps.length - 1));
  }

  return (
    <section className="timeline-panel" aria-label="Lesson timeline">
      <div className="timeline-copy">
        <span className="eyebrow">{step.eyebrow}</span>
        <h2>{step.title}</h2>
        <p>{step.explanation}</p>
      </div>

      <div className="timeline-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="playback-row">
        <div className="icon-controls">
          <button
            className="icon-button"
            type="button"
            aria-label="Restart timeline"
            title="Restart"
            onClick={() => moveTo(0)}
          >
            <RotateCcw size={17} />
          </button>
          <button
            className="icon-button"
            type="button"
            aria-label="Previous step"
            title="Previous step"
            disabled={currentStep === 0}
            onClick={() => moveTo(currentStep - 1)}
          >
            <SkipBack size={18} />
          </button>
          <button
            className="play-button"
            type="button"
            aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
            onClick={() => onPlayingChange(!isPlaying)}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            className="icon-button"
            type="button"
            aria-label="Next step"
            title="Next step"
            disabled={currentStep === steps.length - 1}
            onClick={() => moveTo(currentStep + 1)}
          >
            <SkipForward size={18} />
          </button>
        </div>

        <label className="speed-control">
          Speed
          <select
            value={speed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </label>
      </div>
    </section>
  );
}