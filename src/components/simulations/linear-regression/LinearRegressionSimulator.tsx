"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TimelinePlayer, type TimelineStep } from "@/components/animation/TimelinePlayer";
import { MetricCard } from "@/components/diagrams/MetricCard";
import { Activity, RotateCw, Sigma, TrendingUp } from "lucide-react";
import {
  computeLoss,
  computeRSquared,
  gradientDescentStep,
  generateDataset,
  predict,
} from "./engine";
import { createInitialState, type LinearRegressionState } from "./state";

const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: "scatter",
    eyebrow: "Step 01 · The data",
    title: "Points scattered around a hidden line",
    explanation:
      "Each point is a real-world observation. There is a true relationship between x and y, hidden underneath some noise.",
  },
  {
    id: "guess",
    eyebrow: "Step 02 · A first guess",
    title: "Start with a flat line",
    explanation:
      "The model begins with slope 0 and intercept 0 — a flat line that clearly doesn't fit the data yet.",
  },
  {
    id: "loss",
    eyebrow: "Step 03 · Measuring error",
    title: "Loss measures how wrong the line is",
    explanation:
      "Mean squared error averages the squared vertical distance between each point and the line. Bigger gaps, bigger loss.",
  },
  {
    id: "descent",
    eyebrow: "Step 04 · Gradient descent",
    title: "Small steps that reduce the loss",
    explanation:
      "Each step nudges the slope and intercept in the direction that reduces loss the fastest, until the line converges.",
  },
];

type ChartPoint = {
  tick: number;
  loss: number;
};

export function LinearRegressionSimulator() {
  const [state, setState] = useState<LinearRegressionState>(() => createInitialState());
  const [currentStep, setCurrentStep] = useState(0);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);

  const loss = computeLoss(state.points, state.slope, state.intercept);
  const rSquared = computeRSquared(state.points, state.slope, state.intercept);
  const xValues = state.points.map((point) => point.x);
  const xMin = Math.min(...xValues, -5);
  const xMax = Math.max(...xValues, 5);
  const linePoints = [
    { x: xMin, y: predict(xMin, state.slope, state.intercept) },
    { x: xMax, y: predict(xMax, state.slope, state.intercept) },
  ];

  useEffect(() => {
    if (!state.isPlaying) return;

    const timer = window.setInterval(() => {
      setState((current) => {
        const stepsThisTick = Math.max(1, Math.round(2 * current.speed));
        let { slope, intercept } = current;
        for (let index = 0; index < stepsThisTick; index += 1) {
          ({ slope, intercept } = gradientDescentStep(
            current.points,
            slope,
            intercept,
            current.learningRate,
          ));
        }
        return { ...current, slope, intercept, epoch: current.epoch + stepsThisTick };
      });
    }, 200);

    return () => window.clearInterval(timer);
  }, [state.isPlaying]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setChartData((points) => [
        ...points.slice(-39),
        { tick: (points.at(-1)?.tick ?? 0) + 1, loss: Math.round(loss * 100) / 100 },
      ]);
    }, 300);

    return () => window.clearInterval(timer);
  }, [loss]);

  function updateState(patch: Partial<LinearRegressionState>) {
    setState((current) => ({ ...current, ...patch }));
  }

  function regenerateData() {
    setState((current) => ({
      ...current,
      points: generateDataset(
        current.pointCount,
        current.trueSlope,
        current.trueIntercept,
        current.noise,
        Math.round(Math.random() * 1000),
      ),
      slope: 0,
      intercept: 0,
      epoch: 0,
    }));
    setChartData([]);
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

      <section className="simulator-panel" aria-label="Linear regression simulator">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Fit the line</span>
            <h2>y = {state.slope.toFixed(2)}x + {state.intercept.toFixed(2)}</h2>
          </div>
          <div className="status-pill">
            <Activity size={15} />
            {state.isPlaying ? "Training" : "Paused"}
          </div>
        </div>

        <div className="flow-stage chart-stage">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart margin={{ top: 16, right: 24, left: -10, bottom: 8 }}>
              <CartesianGrid stroke="#26332f" />
              <XAxis type="number" dataKey="x" domain={[xMin, xMax]} tick={{ fill: "#72827b", fontSize: 11 }} />
              <YAxis type="number" dataKey="y" tick={{ fill: "#72827b", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#12201b", border: "1px solid #2a3b34", borderRadius: 4, fontSize: 12 }} />
              <Scatter data={state.points} dataKey="y" fill="#6ba6e7" isAnimationActive={false} />
              <Line
                data={linePoints}
                dataKey="y"
                stroke="#6be7b7"
                strokeWidth={2.5}
                dot={false}
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="control-strip">
          <label className="traffic-control">
            <span>
              Slope <strong>{state.slope.toFixed(2)}</strong>
            </span>
            <input
              type="range"
              min="-4"
              max="4"
              step="0.05"
              value={state.slope}
              disabled={state.isPlaying}
              onChange={(event) => updateState({ slope: Number(event.target.value) })}
            />
          </label>

          <label className="traffic-control">
            <span>
              Intercept <strong>{state.intercept.toFixed(2)}</strong>
            </span>
            <input
              type="range"
              min="-6"
              max="6"
              step="0.05"
              value={state.intercept}
              disabled={state.isPlaying}
              onChange={(event) => updateState({ intercept: Number(event.target.value) })}
            />
          </label>

          <label>
            Learning rate
            <select
              value={state.learningRate}
              onChange={(event) => updateState({ learningRate: Number(event.target.value) })}
            >
              <option value={0.005}>0.005</option>
              <option value={0.01}>0.01</option>
              <option value={0.02}>0.02</option>
              <option value={0.05}>0.05</option>
              <option value={0.1}>0.1</option>
            </select>
          </label>

          <div className="server-actions" aria-label="Dataset controls">
            <button className="quiet-button" type="button" onClick={regenerateData}>
              <RotateCw size={15} /> Regenerate data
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
          <MetricCard label="Loss (MSE)" value={loss.toFixed(2)} unit="" icon={<Sigma size={17} />} />
          <MetricCard label="R² score" value={rSquared.toFixed(3)} unit="" icon={<TrendingUp size={17} />} />
          <MetricCard label="Epoch" value={state.epoch.toString()} unit="" icon={<Activity size={17} />} />
          <MetricCard label="Data points" value={state.points.length.toString()} unit="" icon={<Sigma size={17} />} />
        </div>

        <div className="chart-block">
          <div className="chart-title">
            <span>Loss trend</span>
            <strong>{loss.toFixed(2)}</strong>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={chartData} margin={{ top: 8, right: 0, left: -35, bottom: 0 }}>
              <defs>
                <linearGradient id="lossFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffb86b" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#ffb86b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="tick" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#72827b", fontSize: 10 }} domain={[0, "auto"]} />
              <Tooltip contentStyle={{ background: "#12201b", border: "1px solid #2a3b34", borderRadius: 4, fontSize: 12 }} />
              <Area type="monotone" dataKey="loss" stroke="#ffb86b" strokeWidth={2} fill="url(#lossFill)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="server-health">
          <div className="chart-title">
            <span>Point count</span>
            <strong>{state.pointCount}</strong>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={state.pointCount}
            onChange={(event) => updateState({ pointCount: Number(event.target.value) })}
          />

          <div className="chart-title" style={{ marginTop: 16 }}>
            <span>Noise</span>
            <strong>{state.noise.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min="0"
            max="4"
            step="0.25"
            value={state.noise}
            onChange={(event) => updateState({ noise: Number(event.target.value) })}
          />
        </div>
      </aside>
    </div>
  );
}
