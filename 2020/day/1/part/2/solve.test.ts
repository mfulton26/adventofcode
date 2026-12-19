import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1721
979
366
299
675
1456`;

  expect(solve(input)).toBe(241861950);
});
