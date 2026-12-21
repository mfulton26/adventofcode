import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
  expect(solve(input)).toBe(193050);
});
