import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name }: TestContext) => {
  assert.equal(solve(`939\n${name}`), expected);
};

test("7,13,x,x,59,x,31,19", expect(1068781));
test("17,x,13,19", expect(3417));
test("67,7,59,61", expect(754018));
test("67,x,7,59,61", expect(779210));
test("67,7,x,59,61", expect(1261476));
test("1789,37,47,1889", expect(1202161486));
