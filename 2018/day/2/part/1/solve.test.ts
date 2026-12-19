import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
abcdef
babab
abbcde
abcccd
aabcd
abcde
ababa`;

  expect(solve(input)).toBe(12);
});
