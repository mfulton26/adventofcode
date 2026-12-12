import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
101 301 501
102 302 502
103 303 503
201 401 601
202 402 602
203 403 603`;

  assert.equal(solve(input), 3);
});
