function* solve(input) {
  let result = 0;
  const grid = input.trimEnd().split("\n");
  const { length: height, 0: { length: width } } = grid;
  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      if (grid[y][x] !== "#") continue;
      for (let size = Math.min(height - y, width - x) - 1; size > 0; size--) {
        if (grid[y][x + size] !== "#") continue;
        if (grid[y + size][x] !== "#") continue;
        if (grid[y + size][x + size] !== "#") continue;
        result++;
      }
    }
  }
  part1: yield result;
  for (let y = 0; y < height - 2; y++) {
    for (let x = 1; x < width - 1; x++) {
      if (grid[y][x] !== "#") continue;
      for (let dy = Math.min(x, height - 2 - y); dy > 0; dy--) {
        for (let dx = Math.min(width - x, height - y - dy) - 1; dx > 0; dx--) {
          if (grid[y + dx][x - dy] !== "#") continue;
          if (grid[y + dy][x + dx] !== "#") continue;
          if (grid[y + dx + dy][x + dx - dy] !== "#") continue;
          result++;
        }
      }
    }
  }
  part2: yield result;
}

part1examples: for (const [input, expected] of Iterator.zip([
  document.querySelectorAll("pre:not(#part2 ~ pre)").values().map(e => e.innerText),
  [1, 1, 1, 1, 2, 2, 2, 2, 5, 30]
])) {
  const [actual] = solve(input);
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
}
part2examples: for (const [input, expected] of Iterator.zip([
  document.querySelectorAll("#part2 ~ pre").values().map(e => e.innerText),
  [1, 1, 1, 1, 6, 6, 5, 196]
])) {
  const [, actual] = solve(input);
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
}

fetch(`${location.origin}${location.pathname}/input`)
  .then(response => response.text())
  .then(input => solve(input).forEach(answer => console.log('⭐', answer)));
