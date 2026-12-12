import assert from "node:assert/strict";
import { test } from "node:test";
import { createProgram } from "./intcode.ts";

test("createProgram handles quine-style output", () => {
  const memory = [
    109,
    1,
    204,
    -1,
    1001,
    100,
    1,
    100,
    1008,
    100,
    16,
    101,
    1006,
    101,
    0,
    99,
  ];
  const expected = [...memory];

  assert.deepEqual(createProgram(memory)().toArray(), expected);
});

test("program supports relative mode output", () => {
  const memory = [104, 1125899906842624, 99];

  assert.deepEqual(createProgram(memory)().toArray(), [1125899906842624]);
});

test("program writes to relative-address parameters", () => {
  const memory = [109, 1, 203, 2, 204, 2, 99];

  assert.deepEqual(createProgram(memory)().toArray(), [0]);
  assert.equal(memory[3], 0);
});
