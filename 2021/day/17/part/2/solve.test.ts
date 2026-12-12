import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = "target area: x=20..30, y=-10..-5";

  assert.equal(solve(input), 112);
});
