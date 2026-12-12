import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("mini example", () => {
  assert.equal(solve(`1,1,1\n2,1,1`), 10);
});

test("example", () => {
  const input = `\
2,2,2
1,2,2
3,2,2
2,1,2
2,3,2
2,2,1
2,2,3
2,2,4
2,2,6
1,2,5
3,2,5
2,1,5
2,3,5`;

  assert.equal(solve(input), 64);
});
