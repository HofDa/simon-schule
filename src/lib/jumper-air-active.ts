/**
 * VS JUMPER Air Active 33400, size 6, simplified from the VS product drawings.
 * Dimensions are in dm, with u pointing forward, v across the seat and z up.
 */
export const jumperShellRows: [u: number, z: number, width: number][] = [
  [2.05, 4.38, 3.75],
  [1.95, 4.55, 4.22],
  [1.0, 4.61, 4.4],
  [0.0, 4.53, 4.3],
  [-0.95, 4.43, 3.95],
  [-1.6, 4.49, 3.15],
  [-1.91, 4.88, 2.45],
  [-2.04, 5.42, 2.60],
  [-1.95, 5.94, 3.9],
  [-1.92, 6.43, 4.32],
  [-2.05, 7.24, 4.15],
  [-2.23, 7.92, 3.89],
  [-2.34, 8.12, 3.15],
];

export const jumperGripRow = 6;
export const jumperFrameWidth = 2.15;
export const jumperFrameProfile: [u: number, z: number][] = [
  [1.42, 4.39],
  [-1.15, 4.39],
  [-2.55, 0.26],
  [2.4, 0.26],
];
export const jumperGlideSpans: [from: number, to: number][] = [
  [-2.53, -2.13],
  [2.0, 2.42],
];
