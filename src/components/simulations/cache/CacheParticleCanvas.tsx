"use client";

import { useEffect, useRef } from "react";

type CacheParticleCanvasProps = {
  requestsPerSecond: number;
  hitRate: number;
  isPlaying: boolean;
  speed: number;
};

type Particle = {
  progress: number;
  isHit: boolean;
  velocity: number;
  opacity: number;
};

export function CacheParticleCanvas({
  requestsPerSecond,
  hitRate,
  isPlaying,
  speed,
}: CacheParticleCanvasProps) {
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
      const visibleCount = Math.min(
        Math.max(Math.round(requestsPerSecond / 25), 8),
        42,
      );
      particlesRef.current = Array.from({ length: visibleCount }, (_, index) => ({
        progress: index / visibleCount,
        isHit: index / visibleCount < hitRate / 100,
        velocity: (0.14 + (index % 5) * 0.008) * speed,
        opacity: 0.45 + (index % 4) * 0.12,
      }));
    }

    function draw(now: number) {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      const deltaTime = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      context.clearRect(0, 0, bounds.width, bounds.height);

      const clientX = bounds.width * 0.08;
      const cacheX = bounds.width * 0.5;
      const dbX = bounds.width * 0.9;
      const laneY = bounds.height * 0.5;

      for (const particle of particlesRef.current) {
        if (isPlaying && !reducedMotion && !document.hidden) {
          particle.progress = (particle.progress + particle.velocity * deltaTime) % 1;
        }

        const color = particle.isHit ? "107, 231, 183" : "255, 184, 107";
        let x: number;

        if (particle.isHit) {
          x = clientX + (cacheX - clientX) * particle.progress;
        } else if (particle.progress < 0.5) {
          x = clientX + (cacheX - clientX) * (particle.progress / 0.5);
        } else {
          x = cacheX + (dbX - cacheX) * ((particle.progress - 0.5) / 0.5);
        }

        context.beginPath();
        context.fillStyle = `rgba(${color}, ${particle.opacity})`;
        context.shadowColor = `rgba(${color}, 0.8)`;
        context.shadowBlur = 8;
        context.arc(x, laneY, 2.4, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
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
  }, [hitRate, isPlaying, requestsPerSecond, speed]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
