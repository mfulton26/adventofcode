import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
London to Dublin = 464
London to Belfast = 518
Dublin to Belfast = 141`;

  assert.equal(solve(input), 605);
});
