import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
cpy 41 a
inc a
inc a
dec a
jnz a 2
dec a
`;

  expect(solve(input)).toBe(42);
});
