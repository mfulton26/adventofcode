import { describe, expect, test } from "vite-plus/test";

import { isValid } from "./solve.ts";

describe("isValid", () => {
  test.each([
    ["aa bb cc dd ee", true],
    ["aa bb cc dd aa", false],
    ["aa bb cc dd aaa", true],
  ])("%s", (input, expected) => {
    expect(isValid(input)).toBe(expected);
  });
});
