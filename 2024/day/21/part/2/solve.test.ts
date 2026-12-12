import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
029A
980A
179A
456A
379A`;

  assert.equal(solve(input, { depth: 2 }), 126384);
});
