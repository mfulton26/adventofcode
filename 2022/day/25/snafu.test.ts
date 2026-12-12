import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { parse, stringify } from "./snafu.ts";

test("toSnafu", async (t) => {
  const expect = (expected: string) => ({ name: value }: TestContext) => {
    assert.equal(stringify(+value), expected);
  };

  await t.test("1", expect("1"));
  await t.test("2", expect("2"));
  await t.test("3", expect("1="));
  await t.test("4", expect("1-"));
  await t.test("5", expect("10"));
  await t.test("6", expect("11"));
  await t.test("7", expect("12"));
  await t.test("8", expect("2="));
  await t.test("9", expect("2-"));
  await t.test("10", expect("20"));
  await t.test("15", expect("1=0"));
  await t.test("20", expect("1-0"));
  await t.test("2022", expect("1=11-2"));
  await t.test("12345", expect("1-0---0"));
  await t.test("314159265", expect("1121-1110-1=0"));
});

test("toDecimal", async (t) => {
  const expect = (expected: number) => ({ name: value }: TestContext) => {
    assert.equal(parse(value), expected);
  };

  await t.test("1=-0-2", expect(1747));
  await t.test("12111", expect(906));
  await t.test("2=0=", expect(198));
  await t.test("21", expect(11));
  await t.test("2=01", expect(201));
  await t.test("111", expect(31));
  await t.test("20012", expect(1257));
  await t.test("112", expect(32));
  await t.test("1=-1=", expect(353));
  await t.test("1-12", expect(107));
  await t.test("12", expect(7));
  await t.test("1=", expect(3));
  await t.test("122", expect(37));
});
