import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
Seed: abcde
Password start: 60
Password length: 8
`;

  expect(solve(input)).toBe("dceacbed");
});
