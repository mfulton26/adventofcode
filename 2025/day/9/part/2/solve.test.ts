import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`;

  assert.equal(solve(input), 24);
});
