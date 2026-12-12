import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name: molecule }: TestContext) => {
  const input = `\
e => H
e => O
H => HO
H => OH
O => HH

${molecule}`;

  assert.equal(solve(input), expected);
};

test("HOH", expect(3));
test("HOHOHO", expect(6));
