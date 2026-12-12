import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
10
`;

  assert.equal(solve(input, { x: 7, y: 4 }), 11);
});
