import { describe, expect, test } from "vite-plus/test";

import { lookAndSay } from "./solve.ts";

describe("lookAndSay", () => {
  test.each([
    ["1", "11"],
    ["11", "21"],
    ["21", "1211"],
    ["1211", "111221"],
    ["111221", "312211"],
  ])("%s", (sequence, expected) => {
    expect(lookAndSay(sequence)).toBe(expected);
  });
});
