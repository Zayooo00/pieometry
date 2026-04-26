export function clamp(n: number, min?: number, max?: number): number {
  if (min !== undefined && n < min) {
    return min;
  }
  if (max !== undefined && n > max) {
    return max;
  }
  return n;
}
