import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
10000`;

  assert.equal(solve(input, { length: 20 }), "01100");
});
