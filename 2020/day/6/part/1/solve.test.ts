import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
abc

a
b
c

ab
ac

a
a
a
a

b`;

  assert.equal(solve(input), 11);
});
