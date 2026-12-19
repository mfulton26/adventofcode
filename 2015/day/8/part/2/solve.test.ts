import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ['""', 6 - 2],
  ['"abc"', 9 - 5],
  ['"aaa\\"aaa"', 16 - 10],
  ['"\\x27"', 11 - 6],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});

test("example", () => {
  const input = `\
""
"abc"
"aaa\\"aaa"
"\\x27"`;

  expect(solve(input)).toBe(19);
});
