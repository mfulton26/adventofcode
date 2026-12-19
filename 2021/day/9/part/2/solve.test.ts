import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
2199943210
3987894921
9856789892
8767896789
9899965678`;

  expect(solve(input)).toBe(1134);
});
