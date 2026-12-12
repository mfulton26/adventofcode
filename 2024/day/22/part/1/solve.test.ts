import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
10
100
2024`;

  assert.equal(solve(input), 37327623);
});
