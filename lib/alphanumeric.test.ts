import assert from "node:assert/strict";
import type { TestContext } from "node:test";
import { test } from "node:test";
import { alphanumericalCompareFn } from "#lib/alphanumeric.ts";

const expect = (expected: unknown) => ({ name }: TestContext) => {
  const [a, b] = name.split(" vs. ");
  assert.strictEqual(alphanumericalCompareFn(a, b), expected);
};

test("alphabetical", async (t) => {
  await t.test("abc vs. abc", expect(0));
  await t.test("abc vs. cba", expect(-1));
  await t.test("cba vs. abc", expect(1));
});

test("numerical", async (t) => {
  await t.test("0 vs. 0", expect(0));
  await t.test("1 vs. 1", expect(0));
  await t.test("1 vs. 10", expect(-1));
  await t.test("10 vs. 1", expect(1));
  await t.test("1 vs. 11", expect(-1));
  await t.test("11 vs. 1", expect(1));
  await t.test("2 vs. 10", expect(-1));
  await t.test("10 vs. 2", expect(1));
});

test("alphanumerical", async (t) => {
  await t.test("abc123 vs. abc123", expect(0));
  await t.test("abc123 vs. 123abc", expect(-1));
  await t.test("123abc vs. abc123", expect(1));
  await t.test("a1b2c3 vs. a1b2c3", expect(0));
  await t.test("a2 vs. a10", expect(-1));
  await t.test("a10 vs. a2", expect(1));
  await t.test("1ab vs. 1ba", expect(-1));
  await t.test("1ba vs. 1ab", expect(1));
});
