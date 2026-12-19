import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
30373
25512
65332
33549
35390`;

  expect(solve(input)).toBe(21);
});
