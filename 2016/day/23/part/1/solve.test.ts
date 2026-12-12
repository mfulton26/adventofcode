import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
cpy 2 a
tgl a
tgl a
tgl a
cpy 1 a
dec a
dec a`;

  assert.equal(solve(input), 3);
});
