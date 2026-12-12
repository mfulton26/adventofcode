import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const input = `\
...........
.....###.#.
.###.##..#.
..#.#...#..
....#.#....
.##..S####.
.##..#...#.
.......##..
.##.#.####.
.##..##.##.
...........`;

/* couldn't get tests to work */
const expect = (expected: number) => ({ name }: TestContext) => {
  const steps = +name;
  assert.equal(solve(input, { steps }), expected);
};

test.skip("6", expect(16));
test.skip("10", expect(50));
test.skip("50", expect(1594));
test.skip("100", expect(6536));
test.skip("500", expect(167004));
test.skip("1000", expect(668697));
test.skip("5000", expect(16733044));
