import test from "node:test";
import assert from "node:assert/strict";
import { leader, rank } from "../web/model.mjs";
test("Ties share rank, missing hours are distinct from zero", () => {
  assert.deepEqual(
    rank([
      ["x", 0],
      ["y", 7],
      ["a", 7],
      ["b", null],
    ]),
    [
      ["a", 7, 1],
      ["y", 7, 1],
      ["x", 0, 3],
    ],
  );
  assert.equal(leader(null, 0), null);
  assert.equal(leader(3, 3), "tie");
});
