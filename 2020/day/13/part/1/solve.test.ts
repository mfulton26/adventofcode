import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
939
7,13,x,x,59,x,31,19`;

  assert.equal(solve(input), 295);
});
