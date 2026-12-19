import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  expect(solve("abc")).toBe("18f47a30");
});
