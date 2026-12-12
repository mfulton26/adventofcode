import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { isValidPassword } from "./solve.ts";

test("isValidPassword", async (t) => {
  const expect = (expected: boolean) => ({ name: string }: TestContext) => {
    assert.equal(isValidPassword(string), expected);
  };

  await t.test("hijklmmn", expect(false));
  await t.test("abbceffg", expect(false));
  await t.test("abbcegjk", expect(false));
});
