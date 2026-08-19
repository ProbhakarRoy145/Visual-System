"use client";

import { useEffect, useState } from "react";
import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import {
  Activity,
  CircleGauge,
  Plus,
  ServerIcon,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ParticleCanvas } from "@/components/animation/ParticleCanvas";
import {
  TimelinePlayer,
  type TimelineStep,
} from "@/components/animation/TimelinePlayer";
import { MetricCard } from "@/components/diagrams/MetricCard";
import { SystemNode } from "@/components/diagrams/SystemNode";
import { calculateMetrics, distributeLoad } from "./engine";
import {
  INITIAL_STATE,
  type LoadBalancerState,
  type RoutingAlgorithm,
  type Server,
} from "./state";

const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: "traffic-arrives",
    eyebrow: "Step 01 · Incoming traffic",
    title: "Requests enter the edge",
    explanation:
      "Clients do not need to know which application server is available. They send every request to one stable endpoint.",
  },
  {
    id: "routing",
    eyebrow: "Step 02 · Distribution",
    title: "The load balancer chooses a route",
    explanation:
      "A routing policy sends each request to a healthy server. Change the algorithm and observe how capacity is shared.",
  },
  {
    id: "failure",
    eyebrow: "Step 03 · Failure handling",
    title: "Health checks protect the pool",
    explanation:
      "Mark a server unhealthy. The load balancer removes it from rotation while traffic continues through the remaining pool.",
  },
  {
    id: "scale",
    eyebrow: "Step 04 · Horizontal scale",
    title: "More servers create headroom",
    explanation:
      "Increase traffic, then add capacity. Latency and error rate improve when the healthy pool can absorb the request volume.",
  },
];

type ChartPoint = {
  tick: number;
  latency: number;
  throughput: number;
  cpu: number;
};

export function LoadBalancerSimulator() {
  const [state, setState] = useState<LoadBalancerState>(INITIAL_STATE);
  const [currentStep, setCurrentStep] = useState(0);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const displayServers = distributeLoad(state);
  const metrics = calculateMetrics({ ...state, servers: displayServers });
  const healthyServerIndexes = displayServers.flatMap((server, index) =>
    server.isHealthy ? [index] : [],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setChartData((points) => [
        ...points.slice(-23),
        {
          tick: (points.at(-1)?.tick ?? 0) + 1,
          latency: metrics.averageLatency,
          throughput: metrics.throughput,
          cpu: metrics.averageCpu,
        },
      ]);
    }, 500);

    return () => window.clearInterval(timer);
  }, [metrics.averageLatency, metrics.throughput, metrics.averageCpu]);

  const nodes: Node[] = [
    {
      id: "client",
      type: "system",
      position: { x: 20, y: 205 },
      data: { kind: "client", title: "Client traffic", detail: `${state.trafficPerSecond.toLocaleString()} req/s` },
      draggable: false,
    },
    {
      id: "load-balancer",
      type: "system",
      position: { x: 315, y: 205 },
      data: { kind: "load-balancer", title: "Load balancer", detail: formatAlgorithm(state.algorithm) },
      draggable: false,
    },
    ...displayServers.map((server, index) => ({
      id: server.id,
      type: "system",
      position: { x: 650, y: 58 + index * 145 },
      data: { kind: "server", title: server.label, detail: server.isHealthy ? `${server.cpuUsage}% CPU` : "Health check failed", healthy: server.isHealthy },
      draggable: false,
    })),
  ];

  const edges: Edge[] = [
    { id: "client-lb", source: "client", target: "load-balancer" },
    ...displayServers.map((server) => ({
      id: `lb-${server.id}`,
      source: "load-balancer",
      target: server.id,
      animated: state.isPlaying && server.isHealthy,
      style: { stroke: server.isHealthy ? "#64766e" : "#813f46", strokeWidth: 1.5 },
    })),
  ];

  function updateState(patch: Partial<LoadBalancerState>) {
    setState((current) => ({ ...current, ...patch }));
  }

  function toggleServer(serverId: string) {
    setState((current) => ({
      ...current,
      servers: current.servers.map((server) =>
        server.id === serverId
          ? { ...server, isHealthy: !server.isHealthy }
          : server,
      ),
    }));
  }

  function addServer() {
    setState((current) => {
      if (current.servers.length >= 5) return current;
      const number = current.servers.length + 1;
      const server: Server = {
        id: `server-${Date.now()}`,
        label: `API 0${number}`,
        capacity: 1200,
        activeConnections: 0,
        cpuUsage: 12,
        isHealthy: true,
      };
      return { ...current, servers: [...current.servers, server] };
    });
  }

  function removeServer() {
    setState((current) =>
      current.servers.length <= 1
        ? current
        : { ...current, servers: current.servers.slice(0, -1) },
    );
  }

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

      <section className="simulator-panel" aria-label="Load balancer simulator">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Live topology</span>
            <h2>Request distribution</h2>
          </div>
          <div className={`status-pill ${metrics.errorRate > 0 ? "warning" : ""}`}>
            {metrics.errorRate > 0 ? <TriangleAlert size={15} /> : <Activity size={15} />}
            {state.isPlaying ? "Simulation running" : "Simulation paused"}
          </div>
        </div>

        <div className="flow-stage">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={{ system: SystemNode }}
            fitView
            fitViewOptions={{ padding: 0.16 }}
            minZoom={0.55}
            maxZoom={1.35}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#26332f" gap={24} size={1} />
            <Controls showInteractive={false} />
          </ReactFlow>
          <ParticleCanvas
            traffic={state.trafficPerSecond}
            healthyServerIndexes={healthyServerIndexes}
            serverCount={displayServers.length}
            isPlaying={state.isPlaying}
            speed={state.speed}
          />
        </div>

        <div className="control-strip">
          <label className="traffic-control">
            <span>
              Traffic <strong>{state.trafficPerSecond.toLocaleString()} req/s</strong>
            </span>
            <input
              type="range"
              min="200"
              max="8000"
              step="100"
              value={state.trafficPerSecond}
              onChange={(event) =>
                updateState({ trafficPerSecond: Number(event.target.value) })
              }
            />
          </label>

          <label>
            Routing algorithm
            <select
              value={state.algorithm}
              onChange={(event) =>
                updateState({ algorithm: event.target.value as RoutingAlgorithm })
              }
            >
              <option value="round-robin">Round robin</option>
              <option value="least-connections">Least connections</option>
              <option value="random">Random</option>
            </select>
          </label>

          <div className="server-actions" aria-label="Server pool controls">
            <button type="button" onClick={addServer} disabled={state.servers.length >= 5}>
              <Plus size={17} /> Add server
            </button>
            <button className="quiet-button" type="button" onClick={removeServer} disabled={state.servers.length <= 1}>
              <Trash2 size={16} /> Remove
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
          <MetricCard label="Throughput" value={metrics.throughput.toLocaleString()} unit="req/s" icon={<Activity size={17} />} />
          <MetricCard label="Avg. latency" value={metrics.averageLatency.toString()} unit="ms" icon={<CircleGauge size={17} />} />
          <MetricCard label="Average CPU" value={metrics.averageCpu.toString()} unit="%" icon={<ServerIcon size={17} />} />
          <MetricCard label="Error rate" value={metrics.errorRate.toFixed(1)} unit="%" icon={<TriangleAlert size={17} />} warning={metrics.errorRate > 0} />
        </div>

        <div className="chart-block">
          <div className="chart-title">
            <span>Latency trend</span>
            <strong>{metrics.averageLatency} ms</strong>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={chartData} margin={{ top: 8, right: 0, left: -35, bottom: 0 }}>
              <defs>
                <linearGradient id="latencyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6be7b7" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#6be7b7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="tick" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#72827b", fontSize: 10 }} domain={[0, "auto"]} />
              <Tooltip contentStyle={{ background: "#12201b", border: "1px solid #2a3b34", borderRadius: 4, fontSize: 12 }} />
              <Area type="monotone" dataKey="latency" stroke="#6be7b7" strokeWidth={2} fill="url(#latencyFill)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mini-chart-grid">
          <div className="chart-block">
            <div className="chart-title">
              <span>Throughput</span>
              <strong>{metrics.throughput.toLocaleString()} req/s</strong>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <AreaChart data={chartData} margin={{ top: 4, right: 0, left: -35, bottom: 0 }}>
                <defs>
                  <linearGradient id="throughputFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ba6e7" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#6ba6e7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="tick" hide />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#72827b", fontSize: 9 }} domain={[0, "auto"]} />
                <Area type="monotone" dataKey="throughput" stroke="#6ba6e7" strokeWidth={2} fill="url(#throughputFill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-block">
            <div className="chart-title">
              <span>Average CPU</span>
              <strong>{metrics.averageCpu}%</strong>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <AreaChart data={chartData} margin={{ top: 4, right: 0, left: -35, bottom: 0 }}>
                <defs>
                  <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffb86b" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#ffb86b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="tick" hide />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#72827b", fontSize: 9 }} domain={[0, 100]} />
                <Area type="monotone" dataKey="cpu" stroke="#ffb86b" strokeWidth={2} fill="url(#cpuFill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="server-health">
          <div className="chart-title">
            <span>Server pool</span>
            <strong>{metrics.healthyServers}/{displayServers.length} healthy</strong>
          </div>
          {displayServers.map((server) => (
            <button key={server.id} type="button" className="server-row" onClick={() => toggleServer(server.id)}>
              <span className={`health-indicator ${server.isHealthy ? "" : "failed"}`} />
              <span>{server.label}</span>
              <span className="cpu-bar"><i style={{ width: `${server.cpuUsage}%` }} /></span>
              <strong>{server.isHealthy ? `${server.cpuUsage}%` : "Failed"}</strong>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

function formatAlgorithm(algorithm: RoutingAlgorithm) {
  return algorithm.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}