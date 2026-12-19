import { describe, expect, test } from "vite-plus/test";

import { decryptName } from "./solve.ts";

describe("decryptName", () => {
  test("qzmt-zixmtkozy-ivhz", () => {
    expect(decryptName({ encryptedName: "qzmt-zixmtkozy-ivhz", sectorId: 343 })).toBe(
      "very encrypted name",
    );
  });
});
