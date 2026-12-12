import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
abcdef
babab
abbcde
abcccd
aabcd
abcde
ababa`;

  assert.equal(solve(input), 12);
});
