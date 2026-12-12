import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
5764801
17807724`;

  assert.equal(solve(input), 14897079);
});
