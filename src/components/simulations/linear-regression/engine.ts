export type DataPoint = { x: number; y: number };

// Deterministic pseudo-random noise so a given seed always reproduces the same "random" dataset.
function pseudoRandom(seed: number): number {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function generateDataset(
  count: number,
  trueSlope: number,
  trueIntercept: number,
  noise: number,
  seedStart = 1,
): DataPoint[] {
  const points: DataPoint[] = [];
  for (let index = 0; index < count; index += 1) {
    const x = (index / Math.max(count - 1, 1)) * 10 - 5;
    const noiseValue = (pseudoRandom(seedStart + index) - 0.5) * 2 * noise;
    const y = trueSlope * x + trueIntercept + noiseValue;
    points.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 });
  }
  return points;
}

export function predict(x: number, slope: number, intercept: number): number {
  return slope * x + intercept;
}

export function computeLoss(points: DataPoint[], slope: number, intercept: number): number {
  if (points.length === 0) return 0;
  const sumSquaredError = points.reduce((sum, point) => {
    const error = predict(point.x, slope, intercept) - point.y;
    return sum + error * error;
  }, 0);
  return sumSquaredError / points.length;
}

export function computeRSquared(points: DataPoint[], slope: number, intercept: number): number {
  if (points.length === 0) return 0;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const totalSumSquares = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  if (totalSumSquares === 0) return 1;
  const residualSumSquares = points.reduce((sum, point) => {
    const error = point.y - predict(point.x, slope, intercept);
    return sum + error * error;
  }, 0);
  return Math.max(0, 1 - residualSumSquares / totalSumSquares);
}

export function gradientDescentStep(
  points: DataPoint[],
  slope: number,
  intercept: number,
  learningRate: number,
): { slope: number; intercept: number } {
  if (points.length === 0) return { slope, intercept };

  let slopeGradient = 0;
  let interceptGradient = 0;
  for (const point of points) {
    const error = predict(point.x, slope, intercept) - point.y;
    slopeGradient += error * point.x;
    interceptGradient += error;
  }
  slopeGradient = (2 / points.length) * slopeGradient;
  interceptGradient = (2 / points.length) * interceptGradient;

  return {
    slope: slope - learningRate * slopeGradient,
    intercept: intercept - learningRate * interceptGradient,
  };
}
