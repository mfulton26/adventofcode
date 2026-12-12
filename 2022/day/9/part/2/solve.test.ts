import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
R 4
U 4
L 3
D 1
R 4
D 1
L 5
R 2`;

  assert.equal(solve(input), 1);
});

test("example 2", () => {
  const input = `\
R 5
U 8
L 8
D 3
R 17
D 10
L 25
U 20`;

  assert.equal(solve(input), 36);
});
