import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { supportsTls } from "./solve.ts";

test("supportsTls", async (t) => {
  const expect = (expected: boolean) => ({ name: ip }: TestContext) => {
    assert.equal(supportsTls(ip), expected);
  };

  await t.test("abba[mnop]qrst", expect(true));
  await t.test("abcd[bddb]xyyx", expect(false));
  await t.test("aaaa[qwer]tyui", expect(false));
  await t.test("ioxxoj[asdfgh]zxcvbn", expect(true));
});
