import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
###########
#0.1.....2#
#.#######.#
#4.......3#
###########`;

  expect(solve(input)).toBe(14);
});
