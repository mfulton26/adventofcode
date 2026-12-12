import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = "2333133121414131402";

  assert.equal(solve(input), 2858);
});
