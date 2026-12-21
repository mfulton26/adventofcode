import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
])("%s", (input, expected) => {
  const actual = solve(input);
  expect(actual).toBe(expected);
});
