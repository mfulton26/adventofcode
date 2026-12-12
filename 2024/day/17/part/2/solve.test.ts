import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`;

  assert.equal(solve(input), "117440");
});
