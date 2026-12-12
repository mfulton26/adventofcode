import { init } from "z3-solver";

const instructionPattern = /^(?<a>.+) is (?:(?<type>at) (?<x>-?\d+),(?<y>-?\d+)|(?<dx>[-+]?\d+),(?<dy>[-+]?\d+) (?<type>from) (?<b>.+)|(?<type>between) (?<b>.+) and (?<c>.+))$/gm;

export default async function* solve(input, { part } = {}) {
  const instructions = input.matchAll(instructionPattern)
    .map(({ groups: { a, type, x, y, dx, dy, b, c } }) =>
      ({ a, type, x: +x, y: +y, dx: +dx, dy: +dy, b, c }))
    .toArray();
  if (part !== 2) {
    const instructionByLocation = new Map(instructions.map((instruction) =>
      [instruction.a, instruction]));
    const resolved = new Map();
    const handlers = {
      at: ({ x, y }) => [x, y],
      from: ({ dx, dy, b }) => {
        const [originX, originY] = getCoordinates(b);
        return [originX + dx, originY + dy];
      },
      between: ({ b, c }) => {
        const [[x1, y1], [x2, y2]] = [getCoordinates(b), getCoordinates(c)];
        return [(x1 + x2) / 2, (y1 + y2) / 2];
      },
    };
    const getCoordinates = (location) =>
      resolved.getOrInsertComputed(location, () => {
        const instruction = instructionByLocation.get(location);
        return handlers[instruction.type](instruction);
      });
    part1: yield getCoordinates("SHOVEL").join(",");
  }
  if (part !== 1) {
    const { Context } = await init();
    const { Solver, Real } = new Context("aoc2026-day7");
    const solver = new Solver();
    const locations = new Map();
    const coordinates = (name) =>
      locations.getOrInsertComputed(name, () =>
        [Real.const(`${name}_x`), Real.const(`${name}_y`)]);
    const mappers = {
      at: ({ a, x, y }) => {
        const [ax, ay] = coordinates(a);
        solver.add(ax.eq(x));
        solver.add(ay.eq(y));
      },
      from: ({ a, b, dx, dy }) => {
        const [ax, ay] = coordinates(a);
        const [bx, by] = coordinates(b);
        solver.add(ax.eq(bx.add(dx)));
        solver.add(ay.eq(by.add(dy)));
      },
      between: ({ a, b, c }) => {
        const [ax, ay] = coordinates(a);
        const [bx, by] = coordinates(b);
        const [cx, cy] = coordinates(c);
        solver.add(ax.mul(2).eq(bx.add(cx)));
        solver.add(ay.mul(2).eq(by.add(cy)));
      },
    };
    for (const instruction of instructions) {
      mappers[instruction.type](instruction);
    }
    if (await solver.check() !== "sat") throw new Error("No solution found");
    const [x, y] = coordinates("X").map((coordinate) =>
      +solver.model().eval(coordinate));
    yield `${x},${y}`;
  }
}
