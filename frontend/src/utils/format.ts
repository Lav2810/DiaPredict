export function formatProbability(prob: number | undefined | null): string {
  if (prob === undefined || prob === null || isNaN(prob)) {
    return '<0.1%';
  }
  if (prob < 0.001) {
    return '<0.1%';
  }
  return `${(prob * 100).toFixed(1)}%`;
}
