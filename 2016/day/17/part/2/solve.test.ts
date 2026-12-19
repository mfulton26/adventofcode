import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["ihgpwlah", 370],
  ["kglvqrro", 492],
  ["ulqzkmiv", 830],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
