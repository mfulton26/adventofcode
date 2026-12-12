import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("mjqjpqmgbljsphdztnvjfqwrcgsmlb", expect(7));
test("bvwbjplbgvbhsrlpgdmjqwftvncz", expect(5));
test("nppdvjthqldpwncqszvftbrmjlhg", expect(6));
test("nznrnfrfntjfmvfwmzdfjlvtqnbhcprsg", expect(10));
test("zcfzfwzzqfrljwzlrfnpqdbhtmscgvjw", expect(11));
