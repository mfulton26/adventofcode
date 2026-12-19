import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["abcdef", 609043],
  ["pqrstuv", 1048970],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
