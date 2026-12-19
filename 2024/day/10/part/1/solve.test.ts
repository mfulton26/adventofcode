import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`;

  expect(solve(input)).toBe(36);
});
