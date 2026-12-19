import { expect, test } from "vite-plus/test";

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

  expect(solve(input)).toBe(36);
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

  expect(solve(input)).toBe(103);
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

  expect(solve(input)).toBe(3509);
});
