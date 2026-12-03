function* solve(input) {
  const waypoints = "roygbv";
  const program = input.trimEnd();
  let distance = 0;
  for (const char of program)
    do { distance++ } while (char !== waypoints[distance % waypoints.length]);
  part1: yield distance;
  const weights = Array.from(waypoints)
    .reduce((m, c, i) => m.set(c, i || waypoints.length), new Map);
  const rearranged = Array.from(program)
    .sort((a, b) => weights.get(b) - weights.get(a)).join('');
  console.debug({ program, rearranged });
  part2: yield solve(rearranged).next().value;
}

part1examples: for (const [input, expected] of [
  ["obbvb", 16],
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
]) {
  const [actual] = solve(input);
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { input, actual, expected });
}
part2examples: for (const [input, expected] of [
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
]) {
  const [, actual] = solve(input)
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { input, actual, expected });
}

fetch(`${location.origin}${location.pathname}/input`)
  .then(response => response.text())
  .then(input => solve(input).forEach(answer => console.log('⭐', answer)));
