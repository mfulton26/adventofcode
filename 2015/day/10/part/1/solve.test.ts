import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { lookAndSay } from "./solve.ts";

test("lookAndSay", async (t) => {
  const expect = (expected: string) => ({ name: sequence }: TestContext) => {
    assert.equal(lookAndSay(sequence), expected);
  };

  await t.test("1", expect("11"));
  await t.test("11", expect("21"));
  await t.test("21", expect("1211"));
  await t.test("1211", expect("111221"));
  await t.test("111221", expect("312211"));
});
