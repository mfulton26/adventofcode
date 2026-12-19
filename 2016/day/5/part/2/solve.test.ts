import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  expect(solve("abc")).toBe("05ace8e3");
});
