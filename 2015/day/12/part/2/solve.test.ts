import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["[1,2,3]", 6],
  ['[1,{"c":"red","b":2},3]', 4],
  ['{"d":"red","e":[1,2,3,4],"f":5}', 0],
  ['[1,"red",5]', 6],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
