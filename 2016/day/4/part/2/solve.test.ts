import assert from "node:assert/strict";
import { test } from "node:test";
import { decryptName } from "./solve.ts";

test("decryptName", async (t) => {
  await t.test("qzmt-zixmtkozy-ivhz", () => {
    assert.equal(
      decryptName({ encryptedName: "qzmt-zixmtkozy-ivhz", sectorId: 343 }),
      "very encrypted name",
    );
  });
});
