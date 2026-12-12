import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
1-3 a: abcde
1-3 b: cdefg
2-9 c: ccccccccc`;

  assert.equal(solve(input), 2);
});
