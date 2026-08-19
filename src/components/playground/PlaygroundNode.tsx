"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import {
  Bell,
  Cloud,
  Database,
  Globe,
  HardDrive,
  Search,
  ServerIcon,
  ShieldCheck,
  Waypoints,
  Workflow,
  Zap,
} from "lucide-react";
import type { PlaygroundNodeKind } from "@/lib/architecture-review";

export type PlaygroundNodeData = {
  kind: PlaygroundNodeKind;
  label: string;
};

const ICONS: Record<PlaygroundNodeKind, React.ComponentType<{ size?: number }>> = {
  client: Cloud,
  "load-balancer": ShieldCheck,
  "api-gateway": Waypoints,
  cache: Zap,
  queue: Workflow,
  database: Database,
  cdn: Globe,
  "object-storage": HardDrive,
  worker: ServerIcon,
  microservice: ServerIcon,
  search: Search,
  notification: Bell,
};

export function PlaygroundNode({ data, selected }: NodeProps<Node<PlaygroundNodeData>>) {
  const Icon = ICONS[data.kind];
  return (
    <div className={`system-node ${selected ? "selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <Handle type="target" position={Position.Top} id="top" />
      <span className="node-icon">
        <Icon size={20} />
      </span>
      <span>
        <strong>{data.label}</strong>
        <small>{data.kind.replace("-", " ")}</small>
      </span>
      <Handle type="source" position={Position.Right} />
      <Handle type="source" position={Position.Bottom} id="bottom" />
    </div>
  );
}
