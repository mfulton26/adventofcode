import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
5 1 9 5
7 5 3
2 4 6 8`;

  assert.equal(solve(input), 18);
});
