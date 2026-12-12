import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test('""', expect(2 - 0));
test('"abc"', expect(5 - 3));
test('"aaa\\"aaa"', expect(10 - 7));
test('"\\x27"', expect(6 - 1));

test("example", () => {
  const input = `\
""
"abc"
"aaa\\"aaa"
"\\x27"`;

  assert.equal(solve(input), 12);
});
