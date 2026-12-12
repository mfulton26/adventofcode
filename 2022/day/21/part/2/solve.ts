import { init } from "z3-solver";

type Operator = "+" | "-" | "*" | "/";
type NumberJob = number;
type OperationJob = { a: string; operator: Operator; b: string };
type Job = NumberJob | OperationJob;

export default async function solve(input: string) {
  const monkeyToJob = input.matchAll(
    /^(?<monkey>.+): (?:(?<number>\d+)|(?<a>.+?) (?<operator>[+\-*/]) (?<b>.+?))$/gm,
  ).reduce(
    (map, { groups: { monkey, number, a, operator, b } = {} }) =>
      map.set(monkey, number ? +number : { a, operator, b } as Job),
    new Map<string, Job>(),
  );
  const root = monkeyToJob.get("root") as OperationJob;
  const { Context } = await init();
  const { Int, Solver } = new Context("aoc2022-day21");
  const solver = new Solver();
  const humn = Int.const("humn");
  type Z3Int = typeof humn;
  const cache = new Map([["humn", humn]]);
  const mappers: Record<Operator, (a: Z3Int, b: Z3Int) => Z3Int> = {
    "+": (a, b) => a.add(b),
    "-": (a, b) => a.sub(b),
    "*": (a, b) => a.mul(b),
    "/": (a, b) => (solver.add(b.neq(0), a.mod(b).eq(0)), a.div(b)),
  }
  const build = (monkey: string): Z3Int =>
    cache.getOrInsertComputed(monkey, () => {
      const job = monkeyToJob.get(monkey)!;
      if (typeof job === "number") return Int.val(job);
      return mappers[job.operator](build(job.a), build(job.b));
    });
  solver.add(build(root.a).eq(build(root.b)));
  if (await solver.check() !== "sat") throw new Error("No solution found");
  return +solver.model().eval(humn);
}
