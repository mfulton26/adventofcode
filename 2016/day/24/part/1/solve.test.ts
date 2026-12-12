import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
###########
#0.1.....2#
#.#######.#
#4.......3#
###########`;

  assert.equal(solve(input), 14);
});
