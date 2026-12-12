import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

  assert.equal(solve(input), 2);
});
