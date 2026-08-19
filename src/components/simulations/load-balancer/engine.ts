import type {
  LoadBalancerState,
  RoutingAlgorithm,
  Server,
  SimulationMetrics,
} from "./state";

export function selectServer(
  servers: Server[],
  algorithm: RoutingAlgorithm,
  roundRobinIndex: number,
  randomValue = Math.random(),
) {
  const healthyServers = servers.filter((server) => server.isHealthy);

  if (healthyServers.length === 0) {
    return { server: null, nextRoundRobinIndex: roundRobinIndex };
  }

  if (algorithm === "least-connections") {
    return {
      server: healthyServers.reduce((least, server) =>
        server.activeConnections < least.activeConnections ? server : least,
      ),
      nextRoundRobinIndex: roundRobinIndex,
    };
  }

  if (algorithm === "random") {
    const index = Math.min(
      Math.floor(randomValue * healthyServers.length),
      healthyServers.length - 1,
    );
    return {
      server: healthyServers[index],
      nextRoundRobinIndex: roundRobinIndex,
    };
  }

  const index = roundRobinIndex % healthyServers.length;
  return {
    server: healthyServers[index],
    nextRoundRobinIndex: (index + 1) % healthyServers.length,
  };
}

export function calculateMetrics(state: LoadBalancerState): SimulationMetrics {
  const healthyServers = state.servers.filter((server) => server.isHealthy);
  const totalCapacity = healthyServers.reduce(
    (total, server) => total + server.capacity,
    0,
  );
  const throughput = Math.min(state.trafficPerSecond, totalCapacity);
  const droppedRequests = Math.max(state.trafficPerSecond - totalCapacity, 0);
  const loadRatio = totalCapacity === 0 ? 1 : state.trafficPerSecond / totalCapacity;
  const averageLatency = Math.round(28 + 34 * loadRatio ** 2);
  const averageCpu = Math.min(Math.round(14 + loadRatio * 78), 100);

  return {
    requestsPerSecond: state.trafficPerSecond,
    averageLatency: totalCapacity === 0 ? 999 : averageLatency,
    throughput,
    errorRate:
      state.trafficPerSecond === 0
        ? 0
        : Math.round((droppedRequests / state.trafficPerSecond) * 1000) / 10,
    healthyServers: healthyServers.length,
    averageCpu,
  };
}

export function distributeLoad(state: LoadBalancerState): Server[] {
  const healthyServers = state.servers.filter((server) => server.isHealthy);
  const requestShare =
    healthyServers.length === 0
      ? 0
      : state.trafficPerSecond / healthyServers.length;

  return state.servers.map((server) => {
    if (!server.isHealthy) {
      return { ...server, activeConnections: 0, cpuUsage: 0 };
    }

    const utilization = Math.min(requestShare / server.capacity, 1);
    return {
      ...server,
      activeConnections: Math.round(requestShare * 0.08),
      cpuUsage: Math.round(12 + utilization * 84),
    };
  });
}