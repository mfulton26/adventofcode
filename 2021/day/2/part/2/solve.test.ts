import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
forward 5
down 5
forward 8
up 3
down 8
forward 2`;

  expect(solve(input)).toBe(900);
});
