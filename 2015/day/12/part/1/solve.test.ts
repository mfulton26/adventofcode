import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("[1,2,3]", expect(6));
test('{"a":2,"b":4}', expect(6));
test("[[[3]]]", expect(3));
test('{"a":{"b":4},"c":-1}', expect(3));
test('{"a":[-1,1]}', expect(0));
test('[-1,{"a":1}]', expect(0));
test("[]", expect(0));
test("{}", expect(0));
