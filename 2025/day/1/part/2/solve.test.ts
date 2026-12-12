import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

  assert.equal(solve(input), 6);
});
