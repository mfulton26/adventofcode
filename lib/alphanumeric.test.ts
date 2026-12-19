import { describe, expect, test } from "vite-plus/test";

import { alphanumericalCompareFn } from "#lib/alphanumeric.ts";

describe("alphabetical", () => {
  test.each([
    ["abc", "abc", 0],
    ["abc", "cba", -1],
    ["cba", "abc", 1],
  ])("%s vs. %s", (a, b, expected) => {
    expect(alphanumericalCompareFn(a, b)).toBe(expected);
  });
});

describe("numerical", () => {
  test.each([
    ["0", "0", 0],
    ["1", "1", 0],
    ["1", "10", -1],
    ["10", "1", 1],
    ["1", "11", -1],
    ["11", "1", 1],
    ["2", "10", -1],
    ["10", "2", 1],
  ])("%s vs. %s", (a, b, expected) => {
    expect(alphanumericalCompareFn(a, b)).toBe(expected);
  });
});

describe("alphanumerical", () => {
  test.each([
    ["abc123", "abc123", 0],
    ["abc123", "123abc", -1],
    ["123abc", "abc123", 1],
    ["a1b2c3", "a1b2c3", 0],
    ["a2", "a10", -1],
    ["a10", "a2", 1],
    ["1ab", "1ba", -1],
    ["1ba", "1ab", 1],
  ])("%s vs. %s", (a, b, expected) => {
    expect(alphanumericalCompareFn(a, b)).toBe(expected);
  });
});
