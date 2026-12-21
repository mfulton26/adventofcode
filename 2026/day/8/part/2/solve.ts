import { parse } from "../parameters.ts";

function charAt(seed: string, pos: number): string {
  const triangular = (n: number) => (n * (n + 1)) / 2;
  while (pos >= seed.length) {
    const addedIndex = pos - seed.length;
    const k = Math.floor((Math.sqrt(8 * addedIndex + 1) - 1) / 2) + 1;
    const blockStart = seed.length + triangular(k - 1);
    const sourceEnd = 2 * k - 2;
    pos = sourceEnd - (pos - blockStart);
  }
  return seed[pos];
}

export default function solve(input: string, { offset = 100_000_000_000_000 } = {}): string {
  const { seed, start, length } = parse(input);
  return Array.from({ length }, (_, i) => charAt(seed, start + offset - 1 + i)).join("");
}
