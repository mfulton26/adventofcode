import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
20
15
10
5
5`;

  assert.equal(solve(input, { target: 25 }), 4);
});
