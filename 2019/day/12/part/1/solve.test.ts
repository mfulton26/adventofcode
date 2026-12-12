import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("first example", () => {
  const input = `\
<x=-1, y=0, z=2>
<x=2, y=-10, z=-7>
<x=4, y=-8, z=8>
<x=3, y=5, z=-1>`;

  assert.equal(solve(input, { steps: 10 }), 179);
});

test("second example", () => {
  const input = `\
<x=-8, y=-10, z=0>
<x=5, y=5, z=10>
<x=2, y=-7, z=3>
<x=9, y=-8, z=-3>`;

  assert.equal(solve(input, { steps: 100 }), 1940);
});
