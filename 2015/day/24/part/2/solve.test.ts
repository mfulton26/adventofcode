import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
2
3
4
5
7
8
9
10
11`;

  expect(solve(input)).toBe(11 * 4);
});
