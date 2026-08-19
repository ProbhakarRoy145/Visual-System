"use client";

import { useEffect, useState } from "react";
import { Background, Controls, ReactFlow, type Edge, type Node } from "@xyflow/react";
import { Activity, CircleGauge, Database, Layers, Trash2, TriangleAlert } from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TimelinePlayer, type TimelineStep } from "@/components/animation/TimelinePlayer";
import { MetricCard } from "@/components/diagrams/MetricCard";
import { SystemNode } from "@/components/diagrams/SystemNode";
import { CacheParticleCanvas } from "./CacheParticleCanvas";
import { accessCache, calculateCacheMetrics, pickRequestKey } from "./engine";
import { INITIAL_CACHE_STATE, type CacheState, type EvictionPolicy } from "./state";

const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: "read-through",
    eyebrow: "Step 01 · Cache-aside read",
    title: "Every read checks the cache first",
    explanation:
      "Before touching the database, the application checks whether the requested key already lives in the cache.",
  },
  {
    id: "cache-miss",
    eyebrow: "Step 02 · Cache miss",
    title: "Misses fall through to the database",
    explanation:
      "When a key is not cached, the request reaches the database, and the result is written back into the cache for next time.",
  },
  {
    id: "eviction",
    eyebrow: "Step 03 · Eviction",
    title: "A full cache must evict something",
    explanation:
      "Lower the capacity and watch the eviction policy choose a victim: least recently used, least frequently used, or oldest inserted.",
  },
  {
    id: "ttl",
    eyebrow: "Step 04 · Freshness",
    title: "TTL keeps data from going stale",
    explanation:
      "A time-to-live forces entries to expire, trading a lower hit rate for fresher data.",
  },
];

type ChartPoint = {
  tick: number;
  hitRate: number;
  latency: number;
};

export function CacheSimulator() {
  const [state, setState] = useState<CacheState>(INITIAL_CACHE_STATE);
  const [currentStep, setCurrentStep] = useState(0);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const metrics = calculateCacheMetrics(state);

  useEffect(() => {
    if (!state.isPlaying) return;

    const timer = window.setInterval(() => {
      setState((current) => {
        const requestsThisTick = Math.max(
          1,
          Math.round((current.requestsPerSecond / 2) * current.speed),
        );
        let entries = current.entries;
        let hits = current.hits;
        let misses = current.misses;

        for (let index = 0; index < requestsThisTick; index += 1) {
          const key = pickRequestKey();
          const result = accessCache({ ...current, entries }, key);
          entries = result.entries;
          if (result.hit) hits += 1;
          else misses += 1;
        }

        return { ...current, entries, hits, misses };
      });
    }, 500);

    return () => window.clearInterval(timer);
  }, [state.isPlaying]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setChartData((points) => [
        ...points.slice(-23),
        {
          tick: (points.at(-1)?.tick ?? 0) + 1,
          hitRate: metrics.hitRate,
          latency: metrics.averageLatency,
        },
      ]);
    }, 500);

    return () => window.clearInterval(timer);
  }, [metrics.hitRate, metrics.averageLatency]);

  function updateState(patch: Partial<CacheState>) {
    setState((current) => ({ ...current, ...patch }));
  }

  function clearCache() {
    setState((current) => ({ ...current, entries: [], hits: 0, misses: 0 }));
  }

  const nodes: Node[] = [
    {
      id: "client",
      type: "system",
      position: { x: 20, y: 175 },
      data: { kind: "client", title: "Client reads", detail: `${state.requestsPerSecond.toLocaleString()} req/s` },
      draggable: false,
    },
    {
      id: "cache",
      type: "system",
      position: { x: 340, y: 175 },
      data: {
        kind: "cache",
        title: "Cache",
        detail: `${state.entries.length}/${state.capacity} slots · ${state.policy.toUpperCase()}`,
      },
      draggable: false,
    },
    {
      id: "database",
      type: "system",
      position: { x: 660, y: 175 },
      data: { kind: "database", title: "Database", detail: `${metrics.averageLatency} ms avg` },
      draggable: false,
    },
  ];

  const edges: Edge[] = [
    { id: "client-cache", source: "client", target: "cache", animated: state.isPlaying },
    {
      id: "cache-db",
      source: "cache",
      target: "database",
      animated: state.isPlaying,
      style: { stroke: "#a87a4a", strokeWidth: 1.5 },
    },
  ];

  const maxHitCount = Math.max(1, ...state.entries.map((entry) => entry.hitCount));

  return (
    <div className="lesson-workspace">
      <TimelinePlayer
        steps={TIMELINE_STEPS}
        currentStep={currentStep}
        isPlaying={state.isPlaying}
        speed={state.speed}
        onStepChange={setCurrentStep}
        onPlayingChange={(isPlaying) => updateState({ isPlaying })}
        onSpeedChange={(speed) => updateState({ speed })}
      />

      <section className="simulator-panel" aria-label="Cache simulator">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Live topology</span>
            <h2>Read path</h2>
          </div>
          <div className={`status-pill ${metrics.hitRate < 40 ? "warning" : ""}`}>
            {metrics.hitRate < 40 ? <TriangleAlert size={15} /> : <Activity size={15} />}
            {state.isPlaying ? "Simulation running" : "Simulation paused"}
          </div>
        </div>

        <div className="flow-stage">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={{ system: SystemNode }}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.55}
            maxZoom={1.35}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#26332f" gap={24} size={1} />
            <Controls showInteractive={false} />
          </ReactFlow>
          <CacheParticleCanvas
            requestsPerSecond={state.requestsPerSecond}
            hitRate={metrics.hitRate}
            isPlaying={state.isPlaying}
            speed={state.speed}
          />
        </div>

        <div className="control-strip">
          <label className="traffic-control">
            <span>
              Traffic <strong>{state.requestsPerSecond.toLocaleString()} req/s</strong>
            </span>
            <input
              type="range"
              min="100"
              max="2000"
              step="50"
              value={state.requestsPerSecond}
              onChange={(event) =>
                updateState({ requestsPerSecond: Number(event.target.value) })
              }
            />
          </label>

          <label className="traffic-control">
            <span>
              Capacity <strong>{state.capacity} slots</strong>
            </span>
            <input
              type="range"
              min="2"
              max="12"
              step="1"
              value={state.capacity}
              onChange={(event) => updateState({ capacity: Number(event.target.value) })}
            />
          </label>

          <label>
            Eviction policy
            <select
              value={state.policy}
              onChange={(event) => updateState({ policy: event.target.value as EvictionPolicy })}
            >
              <option value="lru">Least recently used</option>
              <option value="lfu">Least frequently used</option>
              <option value="fifo">First in, first out</option>
            </select>
          </label>

          <label>
            TTL
            <select
              value={state.ttlSeconds}
              onChange={(event) => updateState({ ttlSeconds: Number(event.target.value) })}
            >
              <option value={0}>No expiry</option>
              <option value={5}>5 seconds</option>
              <option value={15}>15 seconds</option>
              <option value={30}>30 seconds</option>
            </select>
          </label>

          <div className="server-actions" aria-label="Cache controls">
            <button className="quiet-button" type="button" onClick={clearCache}>
              <Trash2 size={16} /> Clear cache
            </button>
          </div>
        </div>
      </section>

      <aside className="metrics-panel">
        <div className="panel-heading compact">
          <div>
            <span className="eyebrow">Telemetry</span>
            <h2>Live metrics</h2>
          </div>
          <span className="live-dot">Live</span>
        </div>

        <div className="metric-grid">
          <MetricCard label="Hit rate" value={metrics.hitRate.toFixed(1)} unit="%" icon={<Layers size={17} />} warning={metrics.hitRate < 40} />
          <MetricCard label="Avg. latency" value={metrics.averageLatency.toString()} unit="ms" icon={<CircleGauge size={17} />} />
          <MetricCard label="Total requests" value={metrics.totalRequests.toLocaleString()} unit="" icon={<Activity size={17} />} />
          <MetricCard label="Cache misses" value={state.misses.toLocaleString()} unit="" icon={<Database size={17} />} />
        </div>

        <div className="chart-block">
          <div className="chart-title">
            <span>Hit rate trend</span>
            <strong>{metrics.hitRate.toFixed(1)}%</strong>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={chartData} margin={{ top: 8, right: 0, left: -35, bottom: 0 }}>
              <defs>
                <linearGradient id="hitRateFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6be7b7" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#6be7b7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="tick" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#72827b", fontSize: 10 }} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: "#12201b", border: "1px solid #2a3b34", borderRadius: 4, fontSize: 12 }} />
              <Area type="monotone" dataKey="hitRate" stroke="#6be7b7" strokeWidth={2} fill="url(#hitRateFill)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="server-health">
          <div className="chart-title">
            <span>Cached keys</span>
            <strong>{state.entries.length}/{state.capacity} slots</strong>
          </div>
          {state.entries.length === 0 && (
            <p style={{ color: "var(--faint)", fontSize: 12 }}>Cache is empty.</p>
          )}
          {[...state.entries]
            .sort((a, b) => b.hitCount - a.hitCount)
            .map((entry) => (
              <div key={entry.key} className="server-row">
                <span className="health-indicator" />
                <span>{entry.key}</span>
                <span className="cpu-bar">
                  <i style={{ width: `${(entry.hitCount / maxHitCount) * 100}%` }} />
                </span>
                <strong>{entry.hitCount}x</strong>
              </div>
            ))}
        </div>
      </aside>
    </div>
  );
}
