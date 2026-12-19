import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = ">>><<><>><<<>><>>><<<>>><<<><<<>><>><<>>";

  expect(solve(input)).toBe(1514285714288);
});
