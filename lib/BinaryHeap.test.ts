import assert from "node:assert/strict";
import { test } from "node:test";
import BinaryHeap from "#lib/BinaryHeap.ts";

test("pops values in comparator order", () => {
  const heap = new BinaryHeap<number>((a, b) => a - b);
  for (const value of [5, 1, 4, 2, 3]) heap.push(value);
  assert.deepEqual([...heap.drain()], [1, 2, 3, 4, 5]);
});

test("peek does not remove the next value", () => {
  const heap = new BinaryHeap<number>((a, b) => a - b);
  heap.push(2);
  heap.push(1);
  assert.equal(heap.peek(), 1);
  assert.equal(heap.pop(), 1);
  assert.equal(heap.size, 1);
});
