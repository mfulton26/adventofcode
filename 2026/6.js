function* solve(input, {
  pins: [[x1, y1], [x2, y2], [x3, y3]] = [[47, 30], [29, 59], [56, 35]],
  target = 2026,
} = {}) {
  const adj = new Map();
  for (const line of input.trimEnd().split("\n")) {
    const [u, ...neighbors] = line.split(/[-,]/).map(Number);
    for (const v of neighbors) {
      adj.getOrInsert(u, new Set()).add(v);
      adj.getOrInsert(v, new Set()).add(u);
    }
  }
  const size = Math.sqrt(adj.size);
  const corner = adj.keys().find((u) => adj.get(u).size === 2);
  {
    let curr = corner;
    let prevNeighbors = new Set();
    for (let step = (size - 1) / 2; step > 0; step--) {
      const neighbors = adj.get(curr);
      const shoulders = neighbors.difference(prevNeighbors);
      prevNeighbors = neighbors;
      [curr] = shoulders.values().map((u) => adj.get(u))
        .reduce((a, b) => a.intersection(b)).difference(new Set([curr]));
    }
    part1: yield curr;
  }
  {
    const grid = new Uint32Array(adj.size);
    const placed = new Set();
    const at = (r, c) => grid[r * size + c];
    const place = (r, c, node) => placed.add(grid[r * size + c] = node);
    const [down, right] = adj.get(corner);
    place(0, 0, corner);
    place(1, 0, down);
    place(0, 1, right);
    for (let diag = 2; diag <= 2 * size - 2; diag++) {
      const rMin = Math.max(0, diag - size + 1);
      const rMax = Math.min(diag, size - 1);
      for (let r = rMin; r <= rMax; r++) {
        const c = diag - r;
        const pool = r === 0
          ? adj.get(at(0, c - 1)).values().filter((u) => adj.get(u).size < 4)
          : c === 0
            ? adj.get(at(r - 1, 0)).values().filter((u) => adj.get(u).size < 4)
            : adj.get(at(r - 1, c)).intersection(adj.get(at(r, c - 1))).values();
        const node = pool.find((u) => !placed.has(u));
        place(r, c, node);
      }
    }
    const [[r1, c1], [r2, c2], [r3, c3], [rt, ct]] = [1, 2, 3, target]
      .map(id => grid.indexOf(id))
      .map(index => [Math.floor(index / size), index % size]);
    const dr2 = r2 - r1, dc2 = c2 - c1, dx2 = x2 - x1, dy2 = y2 - y1;
    const dr3 = r3 - r1, dc3 = c3 - c1, dx3 = x3 - x1, dy3 = y3 - y1;
    const det = dr2 * dc3 - dr3 * dc2;
    const drt = rt - r1, dct = ct - c1;
    const u = (drt * dc3 - dct * dr3) / det;
    const v = (dct * dr2 - drt * dc2) / det;
    part2: yield `${x1 + u * dx2 + v * dx3},${y1 + u * dy2 + v * dy3}`;
  }
}

example: {
  const input = document.querySelector("pre").innerText;
  for (const [expected, actual] of Iterator.zip([[6, "12,22"], solve(input, {
    pins: document.body.innerText.matchAll(/ID [123] at (\d+),(\d+)/g)
      .map(([, x, y]) => [+x, +y]).toArray(),
    target: 7,
  })])) {
    console.assert(actual === expected, { actual, expected });
  }
}

const response = await fetch(`${location.origin}${location.pathname}/input`);
const input = await response.text();
const expectedIterator = document.body.innerText
  .matchAll(/Your puzzle answer was (?<answer>.*?)\./g)
  .map(({ groups: { answer } }) => answer);
const iterator = solve(input);
console.time("solve");
try {
  while (true) {
    const start = performance.now();
    const { value, done } = iterator.next();
    const duration = performance.now() - start;
    if (done) break;
    const expected = expectedIterator.next().value;
    console.log("⭐", value, `(${duration.toFixed(3)}ms)`,
      ...(expected && value != expected ? [`(expected: ${expected})`] : []));
  }
} finally {
  console.timeEnd("solve");
}
