import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
F10
N3
F7
R90
F11`;

  assert.equal(solve(input), 286);
});
