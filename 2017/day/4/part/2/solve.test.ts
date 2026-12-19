import { describe, expect, test } from "vite-plus/test";

import { isValid } from "./solve.ts";

describe("isValid", () => {
  test.each([
    ["abcde fghij", true],
    ["abcde xyz ecdab", false],
    ["a ab abc abd abf abj", true],
    ["iiii oiii ooii oooi oooo", true],
    ["oiii ioii iioi iiio", false],
  ])("%s", (input, expected) => {
    expect(isValid(input)).toBe(expected);
  });
});
