import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["(())", 0],
  ["()()", 0],
  ["(((", 3],
  ["(()(()(", 3],
  ["))(((((", 3],
  ["())", -1],
  ["))(", -1],
  [")))", -3],
  [")())())", -3],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
