import { createProgram } from "../../../9/intcode.ts";

export default function solve(input: string) {
  const memory: readonly number[] = input.split(",").map(Number);
  const program = createProgram(memory.slice());
  let map = "";
  for (const output of program()) map += String.fromCharCode(output);
  const asciiInput = Array.from(
    buildProgramInput(findRoute(map)),
    (char) => char.charCodeAt(0),
  );

  return createProgram(memory.with(0, 2))(asciiInput).toArray().at(-1)!;
}

export function buildProgramInput(route: string[]) {
  if (!route.length) throw new Error("Scaffold route is empty.");
  const solution = compressRoute(route);
  if (!solution) {
    throw new Error("Unable to fit the route into three movement routines.");
  }

  const routines = solution.routines.map((routine) => routine.join(","));
  while (routines.length < 3) routines.push(routines[0]);
  return [solution.main, ...routines, "n"].join("\n") + "\n";
}

function compressRoute(route: string[]) {
  const failed = new Set<string>();

  function search(
    position: number,
    routines: string[][],
    main: string,
  ): { main: string; routines: string[][] } | undefined {
    if (position === route.length) return { main, routines };
    const nextMainLength = main.length + (main ? 2 : 1);
    if (nextMainLength > 20) return;

    const key = `${position}|${main.length}|${
      routines.map((routine) => routine.join(",")).join("|")
    }`;
    if (failed.has(key)) return;

    for (let index = 0; index < routines.length; index++) {
      const routine = routines[index];
      if (!routine.every((move, offset) => route[position + offset] === move)) {
        continue;
      }
      const name = String.fromCharCode(65 + index);
      const result = search(
        position + routine.length,
        routines,
        main ? `${main},${name}` : name,
      );
      if (result) return result;
    }

    if (routines.length < 3) {
      const name = String.fromCharCode(65 + routines.length);
      for (let end = route.length; end > position; end--) {
        const routine = route.slice(position, end);
        if (routine.join(",").length > 20) continue;
        const result = search(
          end,
          [...routines, routine],
          main ? `${main},${name}` : name,
        );
        if (result) return result;
      }
    }

    failed.add(key);
    return;
  }

  return search(0, [], "");
}

function findRoute(map: string) {
  const grid = map.split("\n").map((line) => Array.from(line));
  const dirChars = { "^": [0, -1], ">": [1, 0], "v": [0, 1], "<": [-1, 0] };
  let y = grid.findIndex((row) => row.some((cell) => cell in dirChars));
  let x = grid[y]?.findIndex((cell) => cell in dirChars) ?? -1;
  let [dx, dy] = dirChars[grid[y][x] as keyof typeof dirChars];
  function isScaffold([x, y]: [x: number, y: number]) {
    const cell = grid[y]?.[x];
    return cell === "#" || cell in dirChars;
  }
  const route: string[] = [];
  function* turns() {
    yield { char: "L", dx: dy, dy: -dx };
    yield { char: "R", dx: -dy, dy: dx };
  }
  while (true) {
    // turns().find(({}))
    const left = { x: dy, y: -dx };
    const right = { x: -dy, y: dx };
    const turn = isScaffold([x + left.x, y + left.y])
      ? "L"
      : isScaffold([x + right.x, y + right.y])
      ? "R"
      : null;
    if (isScaffold([x + left.x, y + left.y])) {
      ({ x: dx, y: dy } = left);
    } else if (isScaffold([x + right.x, y + right.y])) {
      ({ x: dx, y: dy } = right);
    } else {
      break;
    }
    let steps = 0;
    while (isScaffold([x + dx, y + dy])) {
      x += dx;
      y += dy;
      steps++;
    }

    route.push(`${turn},${steps}`);
  }

  return route;
}
