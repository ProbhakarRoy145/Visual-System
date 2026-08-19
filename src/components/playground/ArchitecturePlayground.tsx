"use client";

import { useCallback, useRef, useState } from "react";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
} from "@xyflow/react";
import {
  Download,
  FolderOpen,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { reviewArchitecture, type ArchitectureReview } from "@/lib/architecture-review";
import {
  deleteArchitecture,
  listArchitectures,
  loadArchitecture,
  saveArchitecture,
  type SavedArchitecture,
} from "@/lib/playground-storage";
import { MetricCard } from "@/components/diagrams/MetricCard";
import { PALETTE_ITEMS } from "./paletteItems";
import { PlaygroundNode, type PlaygroundNodeData } from "./PlaygroundNode";

const NODE_TYPES = { playground: PlaygroundNode };

let nodeSequence = 0;

function ArchitecturePlaygroundCanvas() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [review, setReview] = useState<ArchitectureReview | null>(null);
  const [savedList, setSavedList] = useState<SavedArchitecture[]>(() => listArchitectures());
  const [archiveName, setArchiveName] = useState("My architecture");
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((current) => applyNodeChanges(changes, current)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((current) => applyEdgeChanges(changes, current)),
    [],
  );
  const onConnect = useCallback(
    (connection: Connection) => setEdges((current) => addEdge(connection, current)),
    [],
  );

  function onDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }

  function onDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const raw = event.dataTransfer.getData("application/systemslab-node");
    if (!raw) return;
    const paletteItem = JSON.parse(raw) as { kind: PlaygroundNodeData["kind"]; label: string };
    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });

    nodeSequence += 1;
    const newNode: Node = {
      id: `${paletteItem.kind}-${nodeSequence}`,
      type: "playground",
      position,
      data: { kind: paletteItem.kind, label: paletteItem.label },
    };
    setNodes((current) => [...current, newNode]);
    setReview(null);
  }

  function clearCanvas() {
    setNodes([]);
    setEdges([]);
    setReview(null);
  }

  function runReview() {
    setReview(
      reviewArchitecture(
        nodes.map((node) => ({ id: node.id, kind: (node.data as PlaygroundNodeData).kind })),
        edges.map((edge) => ({ source: edge.source, target: edge.target })),
      ),
    );
  }

  function handleSave() {
    if (!archiveName.trim()) return;
    saveArchitecture(archiveName.trim(), nodes, edges);
    setSavedList(listArchitectures());
  }

  function handleLoad(name: string) {
    const record = loadArchitecture(name);
    if (!record) return;
    setNodes(record.nodes);
    setEdges(record.edges);
    setArchiveName(record.name);
    setReview(null);
  }

  function handleDelete(name: string) {
    deleteArchitecture(name);
    setSavedList(listArchitectures());
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${archiveName.trim() || "architecture"}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const text = await file.text();
    const parsed = JSON.parse(text) as { nodes: Node[]; edges: Edge[] };
    setNodes(parsed.nodes ?? []);
    setEdges(parsed.edges ?? []);
    setReview(null);
  }

  return (
    <div className="playground-workspace">
      <aside className="palette-panel" aria-label="Component palette">
        <span className="eyebrow">Drag onto canvas</span>
        <div className="palette-list">
          {PALETTE_ITEMS.map((item) => (
            <div
              key={item.paletteId}
              className="palette-item"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData(
                  "application/systemslab-node",
                  JSON.stringify({ kind: item.kind, label: item.label }),
                );
                event.dataTransfer.effectAllowed = "move";
              }}
            >
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </div>
          ))}
        </div>
      </aside>

      <section className="simulator-panel" aria-label="Architecture canvas">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Canvas</span>
            <h2>Drag, connect, review</h2>
          </div>
          <div className="status-pill">
            {nodes.length} nodes · {edges.length} connections
          </div>
        </div>

        <div className="flow-stage" ref={canvasWrapperRef} onDragOver={onDragOver} onDrop={onDrop}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            deleteKeyCode={["Backspace", "Delete"]}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#26332f" gap={24} size={1} />
            <Controls showInteractive={false} />
            <MiniMap pannable zoomable style={{ background: "#101b17" }} />
          </ReactFlow>
          {nodes.length === 0 && (
            <div className="playground-empty-hint">
              Drag a component from the left panel to get started.
            </div>
          )}
        </div>

        <div className="control-strip playground-toolbar">
          <label className="traffic-control">
            <span>Architecture name</span>
            <input
              type="text"
              value={archiveName}
              onChange={(event) => setArchiveName(event.target.value)}
            />
          </label>

          <div className="server-actions" aria-label="Playground actions">
            <button type="button" onClick={handleSave} disabled={nodes.length === 0}>
              <Save size={16} /> Save
            </button>
            <button className="quiet-button" type="button" onClick={handleExport} disabled={nodes.length === 0}>
              <Download size={16} /> Export
            </button>
            <button className="quiet-button" type="button" onClick={handleImportClick}>
              <Upload size={16} /> Import
            </button>
            <button className="quiet-button" type="button" onClick={clearCanvas} disabled={nodes.length === 0}>
              <Trash2 size={16} /> Clear
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            hidden
            onChange={handleImportFile}
          />
        </div>
      </section>

      <aside className="metrics-panel">
        <div className="panel-heading compact">
          <div>
            <span className="eyebrow">AI review</span>
            <h2>Architecture score</h2>
          </div>
        </div>

        <button className="quiz-submit" type="button" onClick={runReview} disabled={nodes.length === 0}>
          <Sparkles size={16} /> Review this architecture
        </button>

        {review && (
          <>
            <div className="metric-grid">
              <MetricCard label="Overall" value={review.overallScore.toString()} unit="/100" icon={<Sparkles size={17} />} />
              <MetricCard label="Scalability" value={review.scalabilityScore.toString()} unit="/100" icon={<Sparkles size={17} />} />
              <MetricCard label="Reliability" value={review.reliabilityScore.toString()} unit="/100" icon={<Sparkles size={17} />} />
              <MetricCard label="Cost" value={review.costScore.toString()} unit="/100" icon={<Sparkles size={17} />} />
            </div>

            <ReviewList title="Strengths" items={review.strengths} tone="good" />
            <ReviewList title="Bottlenecks" items={review.bottlenecks} tone="warning" />
            <ReviewList title="Missing components" items={review.missingComponents} tone="neutral" />
            <ReviewList title="Recommendations" items={review.recommendations} tone="accent" />
          </>
        )}

        <div className="server-health">
          <div className="chart-title">
            <span>Saved architectures</span>
            <strong>{savedList.length}</strong>
          </div>
          {savedList.length === 0 && (
            <p style={{ color: "var(--faint)", fontSize: 12 }}>Nothing saved yet.</p>
          )}
          {savedList.map((record) => (
            <div key={record.name} className="saved-row">
              <button type="button" onClick={() => handleLoad(record.name)}>
                <FolderOpen size={14} /> {record.name}
              </button>
              <button type="button" className="quiet-button" onClick={() => handleDelete(record.name)}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

function ReviewList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "good" | "warning" | "neutral" | "accent";
}) {
  if (items.length === 0) return null;
  return (
    <div className="review-list">
      <div className="chart-title">
        <span>{title}</span>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item} className={`review-item ${tone}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ArchitecturePlayground() {
  return (
    <ReactFlowProvider>
      <ArchitecturePlaygroundCanvas />
    </ReactFlowProvider>
  );
}
