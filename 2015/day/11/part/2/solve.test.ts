import { describe, expect, test } from "vite-plus/test";

import { isValidPassword } from "./solve.ts";

describe("isValidPassword", () => {
  test.each([
    ["hijklmmn", false],
    ["abbceffg", false],
    ["abbcegjk", false],
  ])("%s", (string, expected) => {
    expect(isValidPassword(string)).toBe(expected);
  });
});
