import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["[1,2,3]", 6],
  ['{"a":2,"b":4}', 6],
  ["[[[3]]]", 3],
  ['{"a":{"b":4},"c":-1}', 3],
  ['{"a":[-1,1]}', 0],
  ['[-1,{"a":1}]', 0],
  ["[]", 0],
  ["{}", 0],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
