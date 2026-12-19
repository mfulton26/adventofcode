import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
Sabqponm
abcryxxl
accszExk
acctuvwj
abdefghi`;

  expect(solve(input)).toBe(31);
});
