import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["ihgpwlah", "DDRRRD"],
  ["kglvqrro", "DDUDRLRRUDRD"],
  ["ulqzkmiv", "DRURDRUDDLLDLUURRDULRLDUUDDDRR"],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
