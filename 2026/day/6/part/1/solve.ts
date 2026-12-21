export default function solve(input: string) {
  const adj = new Map<number, Set<number>>();
  for (const line of input.trimEnd().split("\n")) {
    const [u, ...neighbors] = line.split(/[-,]/).map(Number);
    for (const v of neighbors) {
      adj.getOrInsert(u, new Set()).add(v);
      adj.getOrInsert(v, new Set()).add(u);
    }
  }
  const size = Math.sqrt(adj.size);
  let curr = adj.keys().find((u) => adj.get(u)!.size === 2)!;
  let prevNeighbors = new Set();
  for (let step = (size - 1) / 2; step > 0; step--) {
    const neighbors = adj.get(curr)!;
    const shoulders = neighbors.difference(prevNeighbors);
    prevNeighbors = neighbors;
    [curr] = shoulders
      .values()
      .map((u) => adj.get(u)!)
      .reduce((a, b) => a.intersection(b))
      .difference(new Set([curr]));
  }
  return curr;
}
