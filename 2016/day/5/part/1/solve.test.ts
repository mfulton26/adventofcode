import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  assert.equal(solve("abc"), "18f47a30");
});
