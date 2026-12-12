import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = "125 17";

  assert.equal(solve(input, { blinks: 25 }), 55312);
});
