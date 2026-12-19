import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
3   4
4   3
2   5
1   3
3   9
3   3`;

  expect(solve(input)).toBe(11);
});
