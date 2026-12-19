import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["12345678 after 1 phase", "48226158"],
  ["12345678 after 2 phases", "34040438"],
  ["12345678 after 3 phases", "03415518"],
  ["12345678 after 4 phases", "01029498"],
  ["80871224585914546619083218645595 after 100 phases", "24176176"],
  ["19617804207202209144916044189917 after 100 phases", "73745418"],
  ["69317163492948606335995924319873 after 100 phases", "52432133"],
])("%s", (name, expected) => {
  const input = name.split(" ")[0];
  const phases = +name.match(/after (\d+) phases?/)?.[1]!;
  expect(solve(input, { phases })).toBe(expected);
});
