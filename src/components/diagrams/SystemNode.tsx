"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { Cloud, Database, ServerIcon, ShieldCheck, Zap } from "lucide-react";

export type SystemNodeKind =
  | "client"
  | "load-balancer"
  | "server"
  | "cache"
  | "database";

export type SystemNodeData = {
  kind: SystemNodeKind;
  title: string;
  detail: string;
  healthy?: boolean;
};

const ICONS: Record<SystemNodeKind, React.ComponentType<{ size?: number }>> = {
  client: Cloud,
  "load-balancer": ShieldCheck,
  server: ServerIcon,
  cache: Zap,
  database: Database,
};

export function SystemNode({ data }: NodeProps<Node<SystemNodeData>>) {
  const Icon = ICONS[data.kind];
  return (
    <div className={`system-node ${data.healthy === false ? "unhealthy" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <span className="node-icon">
        <Icon size={21} />
      </span>
      <span>
        <strong>{data.title}</strong>
        <small>{data.detail}</small>
      </span>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
