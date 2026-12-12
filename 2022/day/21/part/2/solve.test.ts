import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", async () => {
  const input = `\
root: pppw + sjmn
dbpl: 5
cczh: sllz + lgvd
zczc: 2
ptdq: humn - dvpt
dvpt: 3
lfqf: 4
humn: 5
ljgn: 2
sjmn: drzm * dbpl
sllz: 4
pppw: cczh / lfqf
lgvd: ljgn * ptdq
drzm: hmdt - zczc
hmdt: 32`;

  assert.equal(await solve(input), 301);
});

test("solves for humn on the right side of subtraction", async () => {
  const input = `\
root: lhs + rhs
lhs: ten - humn
rhs: 3
ten: 10
humn: 0`;

  assert.equal(await solve(input), 7);
});

test("solves for humn on the right side of division", async () => {
  const input = `\
root: lhs + rhs
lhs: ten / humn
rhs: 2
ten: 10
humn: 1`;

  assert.equal(await solve(input), 5);
});

test("solves for humn on the left side of division", async () => {
  const input = `\
root: lhs + rhs
lhs: humn / two
rhs: 3
two: 2
humn: 0`;

  assert.equal(await solve(input), 6);
});
