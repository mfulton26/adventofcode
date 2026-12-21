import { init } from "z3-solver";

import { parse, type Instruction } from "../../instructions.ts";

export default async function solve(input: string) {
  const instructions = parse(input);
  const { Context } = await init();
  const { Solver, Real } = new Context("aoc2026-day7");
  const solver = new Solver();
  type Coordinate = ReturnType<typeof Real.const>;
  const locations = new Map<string, [Coordinate, Coordinate]>();
  const coordinates = (name: string) =>
    locations.getOrInsertComputed(name, () => [Real.const(`${name}_x`), Real.const(`${name}_y`)]);
  const mappers: Record<string, (instruction: Instruction) => void> = {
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
  if ((await solver.check()) !== "sat") throw new Error("No solution found");
  const [x, y] = coordinates("X").map((coordinate) => +solver.model().eval(coordinate));
  return `${x},${y}`;
}
