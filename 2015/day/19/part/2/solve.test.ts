import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["HOH", 3],
  ["HOHOHO", 6],
])("%s", (molecule, expected) => {
  const input = `\
e => H
e => O
H => HO
H => OH
O => HH

${molecule}`;

  expect(solve(input)).toBe(expected);
});
