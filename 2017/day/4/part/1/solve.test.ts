import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { isValid } from "./solve.ts";

test("isValid", async (t) => {
  const expect = (expected: boolean) => ({ name: input }: TestContext) => {
    assert.equal(isValid(input), expected);
  };

  await t.test("aa bb cc dd ee", expect(true));
  await t.test("aa bb cc dd aa", expect(false));
  await t.test("aa bb cc dd aaa", expect(true));
});
