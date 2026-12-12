import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
A Y
B X
C Z`;

  assert.equal(solve(input), 15);
});
