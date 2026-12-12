import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
5-8
0-2
4-7`;

  assert.equal(solve(input), 4294967288);
});
