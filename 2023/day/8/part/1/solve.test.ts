import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example RL", () => {
  const input = `\
RL

AAA = (BBB, CCC)
BBB = (DDD, EEE)
CCC = (ZZZ, GGG)
DDD = (DDD, DDD)
EEE = (EEE, EEE)
GGG = (GGG, GGG)
ZZZ = (ZZZ, ZZZ)`;

  assert.equal(solve(input), 2);
});

test("example LLR", () => {
  const input = `\
LLR

AAA = (BBB, BBB)
BBB = (AAA, ZZZ)
ZZZ = (ZZZ, ZZZ)`;

  assert.equal(solve(input), 6);
});
