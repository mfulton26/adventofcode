import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
broadcaster -> a, b, c
%a -> b
%b -> c
%c -> inv
&inv -> a`;

  assert.equal(solve(input), 32000000);
});

test("example 2", () => {
  const input = `\
broadcaster -> a
%a -> inv, con
&inv -> b
%b -> con
&con -> output`;

  assert.equal(solve(input), 11687500);
});
