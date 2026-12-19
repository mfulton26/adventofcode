import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
svr: aaa bbb
aaa: fft
fft: ccc
bbb: tty
tty: ccc
ccc: ddd eee
ddd: hub
hub: fff
eee: dac
dac: fff
fff: ggg hhh
ggg: out
hhh: out`;

  expect(solve(input)).toBe(2);
});
