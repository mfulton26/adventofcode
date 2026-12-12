import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
Time:      7  15   30
Distance:  9  40  200`;

  assert.equal(solve(input), 71503);
});
