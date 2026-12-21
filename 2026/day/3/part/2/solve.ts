export default function solve(input: string) {
  let result = 0;
  const grid = input.trimEnd().split("\n");
  const { length: gridSize } = grid;
  for (let y = 0; y < gridSize - 1; y++) {
    for (let x = 0; x < gridSize - 1; x++) {
      if (grid[y][x] !== "#") continue;
      for (let dy = Math.min(x, gridSize - 2 - y); dy >= 0; dy--) {
        for (let dx = Math.min(gridSize - x, gridSize - y - dy) - 1; dx > 0; dx--) {
          if (grid[y + dx][x - dy] !== "#") continue;
          if (grid[y + dy][x + dx] !== "#") continue;
          if (grid[y + dx + dy][x + dx - dy] !== "#") continue;
          result++;
        }
      }
    }
  }
  return result;
}
