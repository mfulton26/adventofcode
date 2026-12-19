import { describe, expect, test } from "vite-plus/test";

import { supportsTls } from "./solve.ts";

describe("supportsTls", () => {
  test.each([
    ["abba[mnop]qrst", true],
    ["abcd[bddb]xyyx", false],
    ["aaaa[qwer]tyui", false],
    ["ioxxoj[asdfgh]zxcvbn", true],
  ])("%s", (ip, expected) => {
    expect(supportsTls(ip)).toBe(expected);
  });
});
