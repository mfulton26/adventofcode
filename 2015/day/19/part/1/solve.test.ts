import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["HOH", 4],
  ["HOHOHO", 7],
  ["H2O", 3],
])("%s", (molecule, expected) => {
  const input = `\
H => HO
H => OH
O => HH

${molecule}
`;

  expect(solve(input)).toBe(expected);
});
