import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `5`;

  expect(solve(input)).toBe(3);
});
