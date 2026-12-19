import { describe, expect, test } from "vite-plus/test";

import solve, { isValidPassword } from "./solve.ts";

describe("isValidPassword", () => {
  test.each([
    ["hijklmmn", false],
    ["abbceffg", false],
    ["abbcegjk", false],
  ])("%s", (string, expected) => {
    expect(isValidPassword(string)).toBe(expected);
  });
});

test.each([
  ["abcdefgh", "abcdffaa"],
  ["ghijklmn", "ghjaabcc"],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
