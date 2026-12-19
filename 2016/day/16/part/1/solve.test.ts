import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
10000`;

  expect(solve(input, { length: 20 })).toBe("01100");
});
