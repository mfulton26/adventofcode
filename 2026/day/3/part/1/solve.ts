export default function solve(input: string) {
  let result = 0;
  const grid = input.trimEnd().split("\n");
  const { length: gridSize } = grid;
  for (let y = 0; y < gridSize - 1; y++) {
    for (let x = 0; x < gridSize - 1; x++) {
      if (grid[y][x] !== "#") continue;
      for (let size = Math.min(gridSize - y, gridSize - x) - 1; size > 0; size--) {
        if (grid[y][x + size] !== "#") continue;
        if (grid[y + size][x] !== "#") continue;
        if (grid[y + size][x + size] !== "#") continue;
        result++;
      }
    }
  }
  return result;
}
