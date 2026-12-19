import { expect, test } from "vite-plus/test";

import { generateSecrets } from "./secrets.ts";

test("example", () => {
  expect(generateSecrets(123, { limit: 10 })).toStrictEqual([
    15887950, 16495136, 527345, 704524, 1553684, 12683156, 11100544, 12249484, 7753432, 5908254,
  ]);
});
