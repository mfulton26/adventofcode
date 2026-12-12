import assert from "node:assert/strict";
import { test } from "node:test";
import { exec } from "./solve.ts";

test("example", () => {
  const input = `\
inc a
jio a, +2
tpl a
inc a`;

  assert.deepEqual(exec(input), { a: 2, b: 0 });
});
