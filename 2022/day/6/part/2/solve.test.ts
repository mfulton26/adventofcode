import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("mjqjpqmgbljsphdztnvjfqwrcgsmlb", expect(19));
test("bvwbjplbgvbhsrlpgdmjqwftvncz", expect(23));
test("nppdvjthqldpwncqszvftbrmjlhg", expect(23));
test("nznrnfrfntjfmvfwmzdfjlvtqnbhcprsg", expect(29));
test("zcfzfwzzqfrljwzlrfnpqdbhtmscgvjw", expect(26));
