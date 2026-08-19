import type { PlaygroundNodeKind } from "@/lib/architecture-review";

export type PaletteItem = {
  paletteId: string;
  kind: PlaygroundNodeKind;
  label: string;
  description: string;
};

export const PALETTE_ITEMS: PaletteItem[] = [
  { paletteId: "client", kind: "client", label: "Client", description: "Web or mobile client" },
  { paletteId: "load-balancer", kind: "load-balancer", label: "Load Balancer", description: "Distributes traffic" },
  { paletteId: "api-gateway", kind: "api-gateway", label: "API Gateway", description: "Single entry point" },
  { paletteId: "redis", kind: "cache", label: "Redis", description: "In-memory cache" },
  { paletteId: "kafka", kind: "queue", label: "Kafka", description: "Message queue" },
  { paletteId: "postgresql", kind: "database", label: "PostgreSQL", description: "Relational database" },
  { paletteId: "mongodb", kind: "database", label: "MongoDB", description: "Document database" },
  { paletteId: "cdn", kind: "cdn", label: "CDN", description: "Edge content delivery" },
  { paletteId: "object-storage", kind: "object-storage", label: "Object Storage", description: "Blob / file storage" },
  { paletteId: "worker", kind: "worker", label: "Worker", description: "Background job processor" },
  { paletteId: "microservice", kind: "microservice", label: "Microservice", description: "Independent service" },
  { paletteId: "search", kind: "search", label: "Search Service", description: "Full-text search index" },
  { paletteId: "notification", kind: "notification", label: "Notification Service", description: "Email / push / SMS" },
];
