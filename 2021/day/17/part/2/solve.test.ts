import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = "target area: x=20..30, y=-10..-5";

  expect(solve(input)).toBe(112);
});
