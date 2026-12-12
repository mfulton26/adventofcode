import { createProgram } from "../../../9/intcode.ts";

type Turn = "L" | "R";
type Segment = { turn: Turn; steps: number };
type Routine = Segment[];
type Position = [x: number, y: number];

const directions: Position[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const robotDirections = ["^", ">", "v", "<"];

export default function solve(input: string) {
  const memory: readonly number[] = input.split(",").map(Number);
  const program = createProgram(memory.slice());
  let map = "";
  for (const output of program()) map += String.fromCharCode(output);
  const asciiInput = buildProgramInput(findRoute(map)).split("").map((char) =>
    char.charCodeAt(0)
  );

  return createProgram(memory.with(0, 2))(asciiInput).toArray().at(-1)!;
}

export function buildProgramInput(route: Segment[]) {
  const solution = findRoutineParse(route);
  if (!solution) {
    throw new Error("Unable to fit the route into three movement routines.");
  }

  const names = solution.routines.map((_, index) =>
    String.fromCharCode(65 + index)
  );
  const main = solution.main.map((index) => names[index]).join(",");
  const routines = Array.from(
    { length: 3 },
    (_, index) =>
      formatRoutine(solution.routines[index] ?? solution.routines[0]),
  );
  return [main, ...routines, "n"].join("\n") + "\n";
}

function findRoutineParse(route: Segment[]) {
  const failed = new Set<string>();

  function search(
    position: number,
    routines: Routine[],
    main: number[],
  ): { main: number[]; routines: Routine[] } | undefined {
    if (position === route.length) return { main, routines };
    if (main.length === 10) return;

    const key = `${position}|${main.length}|${
      routines.map(formatRoutine).join("|")
    }`;
    if (failed.has(key)) return;

    for (let index = 0; index < routines.length; index++) {
      const routine = routines[index];
      if (!matchesAt(route, position, routine)) continue;
      const result = search(position + routine.length, routines, [
        ...main,
        index,
      ]);
      if (result) return result;
    }

    if (routines.length < 3) {
      for (let end = route.length; end > position; end--) {
        const routine = route.slice(position, end);
        if (formatRoutine(routine).length > 20) continue;
        const result = search(end, [...routines, routine], [
          ...main,
          routines.length,
        ]);
        if (result) return result;
      }
    }

    failed.add(key);
    return;
  }

  return search(0, [], []);
}

function matchesAt(route: Route, position: number, routine: Routine) {
  return routine.every(({ turn, steps }, index) => {
    const segment = route[position + index];
    return segment?.turn === turn && segment.steps === steps;
  });
}

function formatRoutine(routine: Routine) {
  return routine.flatMap(({ turn, steps }) => [turn, steps]).join(",");
}

type Route = Segment[];

function findRoute(map: string): Route {
  const grid = map.split("\n").map((line) => Array.from(line));
  const { length: height, 0: { length: width } } = grid;
  const match = map.match(/[\^v<>]/)!;
  let x = match.index! % (width + 1);
  let y = Math.floor(match.index! / (width + 1));
  let direction = ["^", ">", "v", "<"].indexOf(match[0]);

  if (direction === -1) throw new Error("Scaffold map has no robot.");

  const isScaffold = (position: Position) =>
    grid[position[1]]?.[position[0]] === "#";
  const route: Route = [];
  const seen = new Set<string>();

  while (true) {
    const state = `${x},${y},${direction}`;
    if (seen.has(state)) throw new Error("Scaffold route contains a loop.");
    seen.add(state);

    let turn: Turn | undefined;
    let nextDirection = direction;
    const [dx, dy] = directions[direction];
    if (!isScaffold([x + dx, y + dy])) {
      const left = (direction + 3) % 4;
      const right = (direction + 1) % 4;
      if (isScaffold([x + directions[left][0], y + directions[left][1]])) {
        turn = "L";
        nextDirection = left;
      } else if (
        isScaffold([x + directions[right][0], y + directions[right][1]])
      ) {
        turn = "R";
        nextDirection = right;
      } else {
        break;
      }
    }

    if (!turn && route.length === 0) {
      throw new Error(
        "Scaffold route starts with a forward movement, not a turn.",
      );
    }

    direction = nextDirection;
    const [stepX, stepY] = directions[direction];
    let steps = 0;
    while (isScaffold([x + stepX, y + stepY])) {
      x += stepX;
      y += stepY;
      steps++;
    }

    if (turn) route.push({ turn, steps });
    else route[route.length - 1].steps += steps;
  }

  return route;
}
