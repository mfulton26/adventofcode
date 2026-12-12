import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test('""', expect(6 - 2));
test('"abc"', expect(9 - 5));
test('"aaa\\"aaa"', expect(16 - 10));
test('"\\x27"', expect(11 - 6));

test("example", () => {
  const input = `\
""
"abc"
"aaa\\"aaa"
"\\x27"`;

  assert.equal(solve(input), 19);
});
