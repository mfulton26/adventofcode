import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

  assert.equal(solve(input), 14);
});
