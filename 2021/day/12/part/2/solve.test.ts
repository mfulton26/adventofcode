import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
start-A
start-b
A-c
A-b
b-d
A-end
b-end`;

  assert.equal(solve(input), 36);
});

test("example 2", () => {
  const input = `\
dc-end
HN-start
start-kj
dc-start
dc-HN
LN-dc
HN-end
kj-sa
kj-HN
kj-dc`;

  assert.equal(solve(input), 103);
});

test("example 3", () => {
  const input = `\
fs-end
he-DX
fs-he
start-DX
pj-DX
end-zg
zg-sl
zg-pj
pj-he
RW-he
fs-DX
pj-RW
zg-RW
start-pj
he-WI
zg-he
pj-fs
start-RW`;

  assert.equal(solve(input), 3509);
});
