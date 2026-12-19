import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
Player 1:
9
2
6
3
1

Player 2:
5
8
4
7
10`;

  expect(solve(input)).toBe(306);
});
