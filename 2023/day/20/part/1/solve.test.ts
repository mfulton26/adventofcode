import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
broadcaster -> a, b, c
%a -> b
%b -> c
%c -> inv
&inv -> a`;

  expect(solve(input)).toBe(32000000);
});

test("example 2", () => {
  const input = `\
broadcaster -> a
%a -> inv, con
&inv -> b
%b -> con
&con -> output`;

  expect(solve(input)).toBe(11687500);
});
