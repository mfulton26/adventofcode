import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
199
200
208
210
200
207
240
269
260
263`;

  assert.equal(solve(input), 5);
});
