import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("[1,2,3]", expect(6));
test('[1,{"c":"red","b":2},3]', expect(4));
test('{"d":"red","e":[1,2,3,4],"f":5}', expect(0));
test('[1,"red",5]', expect(6));
