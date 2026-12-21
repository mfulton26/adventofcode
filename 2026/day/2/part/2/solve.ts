export default function solve(input: string) {
  const waypoints = "roygbv";
  const weights: Record<string, number> = { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 };
  const program = Array.from(input.trimEnd()).sort((a, b) => weights[b] - weights[a]);
  let distance = 0;
  for (const char of program)
    do distance++;
    while (char !== waypoints[distance % waypoints.length]);
  return distance;
}
