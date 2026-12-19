import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
r, wr, b, g, bwu, rb, gb, br

brwrr
bggr
gbbr
rrbgbr
ubwu
bwurrg
brgr
bbrgwb`;

  expect(solve(input)).toBe(16);
});
