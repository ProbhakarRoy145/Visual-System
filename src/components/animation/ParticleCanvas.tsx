"use client";

import { useEffect, useRef } from "react";

type ParticleCanvasProps = {
  traffic: number;
  healthyServerIndexes: number[];
  serverCount: number;
  isPlaying: boolean;
  speed: number;
};

type Particle = {
  progress: number;
  lane: number;
  velocity: number;
  opacity: number;
};

export function ParticleCanvas({
  traffic,
  healthyServerIndexes,
  serverCount,
  isPlaying,
  speed,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frameId = 0;
    let lastTime = performance.now();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(bounds.width * scale);
      canvas.height = Math.round(bounds.height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    }

    function resetParticles() {
      const visibleCount = Math.min(Math.max(Math.round(traffic / 110), 8), 42);
      particlesRef.current = Array.from({ length: visibleCount }, (_, index) => ({
        progress: index / visibleCount,
        lane:
          healthyServerIndexes[index % Math.max(healthyServerIndexes.length, 1)] ??
          0,
        velocity: (0.12 + (index % 5) * 0.008) * speed,
        opacity: 0.45 + (index % 4) * 0.12,
      }));
    }

    function draw(now: number) {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      const deltaTime = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      context.clearRect(0, 0, bounds.width, bounds.height);

      for (const particle of particlesRef.current) {
        if (isPlaying && !reducedMotion && !document.hidden) {
          particle.progress = (particle.progress + particle.velocity * deltaTime) % 1;
        }

        if (particle.progress < 0.48) {
          const localProgress = particle.progress / 0.48;
          drawParticle(
            context,
            55 + (bounds.width * 0.5 - 55) * localProgress,
            bounds.height * 0.5,
            particle.opacity,
          );
        } else {
          const localProgress = (particle.progress - 0.48) / 0.52;
          const targetY =
            ((particle.lane + 1) / Math.max(serverCount + 1, 2)) * bounds.height;
          drawParticle(
            context,
            bounds.width * 0.5 + (bounds.width * 0.42) * localProgress,
            bounds.height * 0.5 + (targetY - bounds.height * 0.5) * localProgress,
            particle.opacity,
          );
        }
      }

      frameId = requestAnimationFrame(draw);
    }

    resize();
    resetParticles();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [healthyServerIndexes, isPlaying, serverCount, speed, traffic]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}

function drawParticle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  opacity: number,
) {
  context.beginPath();
  context.fillStyle = `rgba(107, 231, 183, ${opacity})`;
  context.shadowColor = "rgba(107, 231, 183, 0.8)";
  context.shadowBlur = 8;
  context.arc(x, y, 2.4, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;
}