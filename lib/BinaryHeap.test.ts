import { expect, test } from "vite-plus/test";

import BinaryHeap from "#lib/BinaryHeap.ts";

test("pops values in comparator order", () => {
  const heap = new BinaryHeap<number>((a, b) => a - b);
  for (const value of [5, 1, 4, 2, 3]) heap.push(value);
  expect([...heap.drain()]).toStrictEqual([1, 2, 3, 4, 5]);
});

test("peek does not remove the next value", () => {
  const heap = new BinaryHeap<number>((a, b) => a - b);
  heap.push(2);
  heap.push(1);
  expect(heap.peek()).toBe(1);
  expect(heap.pop()).toBe(1);
  expect(heap.size).toBe(1);
});
