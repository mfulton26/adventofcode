import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = "125 17";

  expect(solve(input)).toBe(55312);
});
