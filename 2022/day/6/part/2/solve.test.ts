import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["mjqjpqmgbljsphdztnvjfqwrcgsmlb", 19],
  ["bvwbjplbgvbhsrlpgdmjqwftvncz", 23],
  ["nppdvjthqldpwncqszvftbrmjlhg", 23],
  ["nznrnfrfntjfmvfwmzdfjlvtqnbhcprsg", 29],
  ["zcfzfwzzqfrljwzlrfnpqdbhtmscgvjw", 26],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
