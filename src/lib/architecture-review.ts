export type PlaygroundNodeKind =
  | "client"
  | "load-balancer"
  | "api-gateway"
  | "cache"
  | "queue"
  | "database"
  | "cdn"
  | "object-storage"
  | "worker"
  | "microservice"
  | "search"
  | "notification";

export type ReviewNode = { id: string; kind: PlaygroundNodeKind };
export type ReviewEdge = { source: string; target: string };

export type ArchitectureReview = {
  scalabilityScore: number;
  reliabilityScore: number;
  costScore: number;
  overallScore: number;
  strengths: string[];
  bottlenecks: string[];
  missingComponents: string[];
  recommendations: string[];
};

// Deterministic heuristic review — no LLM call, since no AI provider credentials
// are configured for this project yet. Swap the body for a real API call later.
export function reviewArchitecture(nodes: ReviewNode[], edges: ReviewEdge[]): ArchitectureReview {
  const kinds = nodes.map((node) => node.kind);
  const has = (kind: PlaygroundNodeKind) => kinds.includes(kind);
  const count = (kind: PlaygroundNodeKind) => kinds.filter((k) => k === kind).length;

  const hasLoadBalancer = has("load-balancer");
  const hasCache = has("cache");
  const hasQueue = has("queue");
  const hasCdn = has("cdn");
  const hasObjectStorage = has("object-storage");
  const databaseCount = count("database");
  const computeCount = count("microservice") + count("worker") + count("api-gateway");

  const fanIn = new Map<string, number>();
  edges.forEach((edge) => fanIn.set(edge.target, (fanIn.get(edge.target) ?? 0) + 1));
  const databaseNodesWithHighFanIn = nodes.filter(
    (node) => node.kind === "database" && (fanIn.get(node.id) ?? 0) >= 3,
  );

  const strengths: string[] = [];
  const bottlenecks: string[] = [];
  const missingComponents: string[] = [];
  const recommendations: string[] = [];

  if (hasLoadBalancer) strengths.push("A load balancer distributes traffic across services.");
  if (hasCache) strengths.push("A cache reduces read load on the database.");
  if (hasQueue) strengths.push("A message queue decouples producers from consumers.");
  if (hasCdn) strengths.push("A CDN offloads static content delivery from the origin.");
  if (databaseCount > 1) strengths.push("Multiple database nodes support replication or failover.");
  if (strengths.length === 0 && nodes.length > 0) {
    strengths.push("The design has a working request path from client to backend.");
  }

  if (!hasLoadBalancer && computeCount > 1) {
    bottlenecks.push(
      "Multiple compute services exist with no load balancer distributing traffic between them.",
    );
  }
  if (databaseCount === 1) {
    bottlenecks.push("A single database instance is a single point of failure and a write bottleneck.");
  }
  if (databaseNodesWithHighFanIn.length > 0) {
    bottlenecks.push(
      `${databaseNodesWithHighFanIn.length} database node(s) receive 3+ direct connections with no cache absorbing reads.`,
    );
  } else if (!hasCache && databaseCount > 0) {
    bottlenecks.push("No cache in front of the database — every read may hit the database directly.");
  }
  if (computeCount > 0 && !hasQueue && databaseCount > 0) {
    bottlenecks.push("Writes appear to go directly to the database with no queue to absorb traffic spikes.");
  }

  if (!hasCache) missingComponents.push("Cache");
  if (!hasQueue) missingComponents.push("Message queue");
  if (!hasLoadBalancer) missingComponents.push("Load balancer");
  if (!hasCdn) missingComponents.push("CDN");
  if (!hasObjectStorage) missingComponents.push("Object storage");

  if (missingComponents.includes("Cache")) {
    recommendations.push("Add a cache in front of the database to absorb hot reads.");
  }
  if (missingComponents.includes("Message queue")) {
    recommendations.push(
      "Introduce a message queue to decouple slow or bursty work from the request path.",
    );
  }
  if (missingComponents.includes("Load balancer") && computeCount > 1) {
    recommendations.push(
      "Put a load balancer in front of your compute services for horizontal scaling and failover.",
    );
  }
  if (databaseCount === 1) {
    recommendations.push("Add a read replica or failover node so the database is not a single point of failure.");
  }
  if (recommendations.length === 0) {
    recommendations.push("This design covers the fundamentals well. Consider adding observability and rate limiting next.");
  }

  const scalabilityScore = clampScore(
    40 + (hasLoadBalancer ? 20 : 0) + (hasCache ? 15 : 0) + (hasQueue ? 15 : 0) + (computeCount >= 2 ? 10 : 0),
  );
  const reliabilityScore = clampScore(
    35 + (hasLoadBalancer ? 15 : 0) + (databaseCount > 1 ? 25 : 0) + (hasQueue ? 15 : 0) + (hasCdn ? 10 : 0),
  );
  const costScore = clampScore(100 - Math.max(0, nodes.length - 5) * 7);
  const overallScore = Math.round((scalabilityScore + reliabilityScore + costScore) / 3);

  return {
    scalabilityScore,
    reliabilityScore,
    costScore,
    overallScore,
    strengths,
    bottlenecks,
    missingComponents,
    recommendations,
  };
}

function clampScore(value: number) {
  return Math.min(100, Math.max(10, Math.round(value)));
}
