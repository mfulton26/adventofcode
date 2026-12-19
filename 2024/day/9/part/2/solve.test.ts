import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = "2333133121414131402";

  expect(solve(input)).toBe(2858);
});
