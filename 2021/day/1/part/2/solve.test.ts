import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
199
200
208
210
200
207
240
269
260
263`;

  expect(solve(input)).toBe(5);
});
