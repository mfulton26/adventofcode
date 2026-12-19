import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("complex example", () => {
  const input = `\
#.######
#>>.<^<#
#.<..<<#
#>v.><>#
#<^v^^>#
######.#`;

  expect(solve(input)).toBe(54);
});
