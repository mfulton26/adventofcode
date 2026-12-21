import { parseCounts } from "../../containers.ts";

export default function solve(input: string) {
  const counts = parseCounts(input);
  return counts.slice(0, 3).reduce((p, [n]) => p * n, 1);
}
