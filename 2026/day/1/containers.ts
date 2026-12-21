export function parseCounts(input: string) {
  return input
    .matchAll(/\d+/gm)
    .map(Number)
    .reduce((m, n) => (m.set(n, (m.get(n) ?? 0) + 1), m), new Map<number, number>())
    .entries()
    .toArray()
    .sort(([, a], [, b]) => b - a);
}
