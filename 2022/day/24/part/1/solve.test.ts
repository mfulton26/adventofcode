import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
#.#####
#.....#
#>....#
#.....#
#...v.#
#.....#
#####.#`;

  expect(solve(input)).toBe(10);
});

test("complex example", () => {
  const input = `\
#.######
#>>.<^<#
#.<..<<#
#>v.><>#
#<^v^^>#
######.#`;

  expect(solve(input)).toBe(18);
});
