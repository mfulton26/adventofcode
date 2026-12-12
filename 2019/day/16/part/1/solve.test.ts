import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: string) => ({ name }: TestContext) => {
  const input = name.split(" ")[0];
  const phases = +name.match(/after (\d+) phases?/)?.[1]!;
  assert.equal(solve(input, { phases }), expected);
};

test("12345678 after 1 phase", expect("48226158"));
test("12345678 after 2 phases", expect("34040438"));
test("12345678 after 3 phases", expect("03415518"));
test("12345678 after 4 phases", expect("01029498"));
test("80871224585914546619083218645595 after 100 phases", expect("24176176"));
test("19617804207202209144916044189917 after 100 phases", expect("73745418"));
test("69317163492948606335995924319873 after 100 phases", expect("52432133"));
