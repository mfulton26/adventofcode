import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ['""', 2 - 0],
  ['"abc"', 5 - 3],
  ['"aaa\\"aaa"', 10 - 7],
  ['"\\x27"', 6 - 1],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});

test("example", () => {
  const input = `\
""
"abc"
"aaa\\"aaa"
"\\x27"`;

  expect(solve(input)).toBe(12);
});
