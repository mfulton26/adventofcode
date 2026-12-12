import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

  assert.equal(solve(input), 4277556);
});
