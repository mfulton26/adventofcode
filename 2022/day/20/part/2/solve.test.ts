import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
2
-3
3
-2
0
4`;

  assert.equal(solve(input), 1623178306);
});
