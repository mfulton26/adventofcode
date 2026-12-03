function* solve(input) {
  const counts = input.matchAll(/\d+/gm).map(Number)
    .reduce((m, n) => (m.set(n, (m.get(n) ?? 0) + 1), m), new Map)
    .entries().toArray().sort(([, a], [, b]) => b - a);
  part1: yield counts.slice(0, 3).reduce((p, [n]) => p * n, 1);
  part2: yield counts.slice(-3).reduce((p, [n]) => p * n, 1);
}

example: {
  const input = document.querySelector("pre").innerText;
  for (const [expected, actual] of Iterator.zip([[186276, 193050], solve(input)])) {
    console.assert(actual === expected);
    console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
  }
}

fetch(`${location.origin}${location.pathname}/input`)
  .then(response => response.text())
  .then(input => solve(input).forEach(answer => console.log('⭐', answer)));
