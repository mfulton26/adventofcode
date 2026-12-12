import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve, { runProgram } from "./solve.ts";

const expect = (expected: number) => ({ name: input }: TestContext) => {
  const options = { memoryReplacements: [] };
  assert.equal(solve(input, options), expected);
};

test("1,9,10,3,2,3,11,0,99,30,40,50", expect(3500));
test("1,0,0,0,99", expect(2));
test("2,3,0,3,99", expect(2));
test("2,4,4,5,99,0", expect(2));
test("1,1,1,4,99,5,6,0,99", expect(30));

test("runProgram", async (t) => {
  const expect = (expected: number[]) => ({ name: input }: TestContext) => {
    assert.deepEqual(runProgram(input.split(",").map(Number)), expected);
  };

  await t.test("1,9,10,3,2,3,11,0,99,30,40,50", expect([3500, 9, 10, 70, 2, 3, 11, 0, 99, 30, 40, 50]));
  await t.test("1,0,0,0,99", expect([2, 0, 0, 0, 99]));
  await t.test("2,3,0,3,99", expect([2, 3, 0, 6, 99]));
  await t.test("2,4,4,5,99,0", expect([2, 4, 4, 5, 99, 9801]));
  await t.test("1,1,1,4,99,5,6,0,99", expect([30, 1, 1, 4, 2, 5, 6, 0, 99]));
});
