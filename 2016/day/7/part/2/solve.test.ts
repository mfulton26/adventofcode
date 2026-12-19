import { describe, expect, test } from "vite-plus/test";

import { supportsSsl } from "./solve.ts";

describe("supportsSsl", () => {
  test.each([
    ["aba[bab]xyz", true],
    ["xyx[xyx]xyx", false],
    ["aaa[kek]eke", true],
    ["zazbz[bzb]cdb", true],
  ])("%s", (ip, expected) => {
    expect(supportsSsl(ip)).toBe(expected);
  });
});
