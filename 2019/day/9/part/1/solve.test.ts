import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("109,1,204,-1,1001,100,1,100,1008,100,16,101,1006,101,0,99", expect("109,1,204,-1,1001,100,1,100,1008,100,16,101,1006,101,0,99"));
test("1102,34915192,34915192,7,4,7,99,0", expect("1219070632396864"));
test("104,1125899906842624,99", expect("1125899906842624"));
