import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `16,1,2,0,4,2,7,1,2,14`;

  assert.equal(solve(input), 168);
});
