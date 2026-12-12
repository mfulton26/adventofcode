import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
forward 5
down 5
forward 8
up 3
down 8
forward 2`;

  assert.equal(solve(input), 900);
});
