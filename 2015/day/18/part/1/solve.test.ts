import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
.#.#.#
...##.
#....#
..#...
#.#..#
####..`;

  expect(solve(input, { steps: 4 })).toBe(4);
});
