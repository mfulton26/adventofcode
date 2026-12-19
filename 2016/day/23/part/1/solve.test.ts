import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
cpy 2 a
tgl a
tgl a
tgl a
cpy 1 a
dec a
dec a`;

  expect(solve(input)).toBe(3);
});
