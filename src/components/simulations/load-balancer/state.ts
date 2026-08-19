export type RoutingAlgorithm =
  | "round-robin"
  | "random"
  | "least-connections";

export type Server = {
  id: string;
  label: string;
  capacity: number;
  activeConnections: number;
  cpuUsage: number;
  isHealthy: boolean;
};

export type SimulationMetrics = {
  requestsPerSecond: number;
  averageLatency: number;
  throughput: number;
  errorRate: number;
  healthyServers: number;
  averageCpu: number;
};

export type LoadBalancerState = {
  trafficPerSecond: number;
  servers: Server[];
  algorithm: RoutingAlgorithm;
  roundRobinIndex: number;
  isPlaying: boolean;
  speed: number;
};

export const INITIAL_SERVERS: Server[] = [
  {
    id: "server-1",
    label: "API 01",
    capacity: 1200,
    activeConnections: 0,
    cpuUsage: 12,
    isHealthy: true,
  },
  {
    id: "server-2",
    label: "API 02",
    capacity: 1200,
    activeConnections: 0,
    cpuUsage: 12,
    isHealthy: true,
  },
  {
    id: "server-3",
    label: "API 03",
    capacity: 1200,
    activeConnections: 0,
    cpuUsage: 12,
    isHealthy: true,
  },
];

export const INITIAL_STATE: LoadBalancerState = {
  trafficPerSecond: 1800,
  servers: INITIAL_SERVERS,
  algorithm: "round-robin",
  roundRobinIndex: 0,
  isPlaying: true,
  speed: 1,
};