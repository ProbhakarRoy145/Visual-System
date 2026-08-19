import { generateDataset, type DataPoint } from "./engine";

export type LinearRegressionState = {
  points: DataPoint[];
  trueSlope: number;
  trueIntercept: number;
  slope: number;
  intercept: number;
  learningRate: number;
  noise: number;
  pointCount: number;
  epoch: number;
  isPlaying: boolean;
  speed: number;
};

export const TRUE_SLOPE = 1.8;
export const TRUE_INTERCEPT = -1.2;
export const DEFAULT_POINT_COUNT = 40;
export const DEFAULT_NOISE = 1.5;

export function createInitialState(): LinearRegressionState {
  return {
    points: generateDataset(DEFAULT_POINT_COUNT, TRUE_SLOPE, TRUE_INTERCEPT, DEFAULT_NOISE, 1),
    trueSlope: TRUE_SLOPE,
    trueIntercept: TRUE_INTERCEPT,
    slope: 0,
    intercept: 0,
    learningRate: 0.02,
    noise: DEFAULT_NOISE,
    pointCount: DEFAULT_POINT_COUNT,
    epoch: 0,
    isPlaying: true,
    speed: 1,
  };
}
