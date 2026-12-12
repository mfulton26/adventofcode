import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { supportsSsl } from "./solve.ts";

test("supportsSsl", async (t) => {
  const expect = (expected: boolean) => ({ name: ip }: TestContext) => {
    assert.equal(supportsSsl(ip), expected);
  };

  await t.test("aba[bab]xyz", expect(true));
  await t.test("xyx[xyx]xyx", expect(false));
  await t.test("aaa[kek]eke", expect(true));
  await t.test("zazbz[bzb]cdb", expect(true));
});
