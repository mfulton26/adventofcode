export default function solve(input: string) {
  const waypoints = "roygbv";
  const program = input.trimEnd();
  let distance = 0;
  for (const char of program)
    do distance++;
    while (char !== waypoints[distance % waypoints.length]);
  return distance;
}
