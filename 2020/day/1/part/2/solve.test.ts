import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
1721
979
366
299
675
1456`;

  assert.equal(solve(input), 241861950);
});
