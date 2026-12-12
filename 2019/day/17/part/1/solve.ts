import { createProgram } from "../../../9/intcode.ts";

export default function solve(input: string) {
  const memory = input.split(",").map(Number);
  const program = createProgram(memory);
  let map = "";
  for (const output of program()) map += String.fromCharCode(output);
  let sum = 0;
  for (const [x, y] of scaffoldIntersections(map)) sum += x * y;
  return sum;
}

export function* scaffoldIntersections(map: string) {
  const grid = map.split("\n")
    .map((line) => Array.from(line, (char) => char !== "."));
  const { length: height, 0: { length: width } } = grid;
  const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!grid[y]?.[x]) continue;
      if (directions.every(([dx, dy]) => grid[y + dy]?.[x + dx])) {
        yield [x, y] as [number, number];
      }
    }
  }
}
