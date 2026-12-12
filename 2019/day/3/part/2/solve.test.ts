import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test(
  "first example",
  () => {
    const input = `\
R8,U5,L5,D3
U7,R6,D4,L4`;
    assert.equal(solve(input), 30);
  },
);

test("second example", () => {
  const input = `\
R75,D30,R83,U83,L12,D49,R71,U7,L72
U62,R66,U55,R34,D71,R55,D58,R83`;
  assert.equal(solve(input), 610);
});

test("third example", () => {
  const input = `\
R98,U47,R26,D63,R33,U87,L62,D20,R33,U53,R51
U98,R91,D20,R16,D67,R40,U7,R15,U6,R7`;
  assert.equal(solve(input), 410);
});
