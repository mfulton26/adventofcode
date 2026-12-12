import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
0
3
0
1
-3`;

  assert.equal(solve(input), 10);
});
