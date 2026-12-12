import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
cpy 41 a
inc a
inc a
dec a
jnz a 2
dec a
`;

  assert.equal(solve(input), 42);
});
