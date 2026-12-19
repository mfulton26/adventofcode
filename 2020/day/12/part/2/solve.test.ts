import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
F10
N3
F7
R90
F11`;

  expect(solve(input)).toBe(286);
});
