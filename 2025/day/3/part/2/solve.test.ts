import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
987654321111111
811111111111119
234234234234278
818181911112111`;

  assert.equal(solve(input), 3121910778619);
});
