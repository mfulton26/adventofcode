import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `3,4,3,1,2`;

  assert.equal(solve(input), 26984457539);
});
