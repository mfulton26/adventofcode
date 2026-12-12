import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("ihgpwlah", expect("DDRRRD"));
test("kglvqrro", expect("DDUDRLRRUDRD"));
test("ulqzkmiv", expect("DRURDRUDDLLDLUURRDULRLDUUDDDRR"));
