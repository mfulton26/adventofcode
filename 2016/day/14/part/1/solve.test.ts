import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
abc`;

  assert.equal(solve(input), 22728);
});
