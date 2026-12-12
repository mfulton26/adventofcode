import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { isValid } from "./solve.ts";

test("isValid", async (t) => {
  const expect = (expected: boolean) => ({ name: input }: TestContext) => {
    assert.equal(isValid(input), expected);
  };

  await t.test("abcde fghij", expect(true));
  await t.test("abcde xyz ecdab", expect(false));
  await t.test("a ab abc abd abf abj", expect(true));
  await t.test("iiii oiii ooii oooi oooo", expect(true));
  await t.test("oiii ioii iioi iiio", expect(false));
});
