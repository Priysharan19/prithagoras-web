import test from "node:test";
import assert from "node:assert/strict";
import * as practiceCore from "../practice-core.mjs";

const { PRACTICE_SET } = practiceCore;

test("the original set has worked solutions and self-review but no answer keys", () => {
  assert.equal(PRACTICE_SET.length, 4);
  assert.equal(PRACTICE_SET.filter(question => question.type === "short-response").length, 2);
  assert.equal(PRACTICE_SET.filter(question => question.type === "written").length, 2);
  assert.equal("checkNumericAnswer" in practiceCore, false);
  for (const question of PRACTICE_SET) {
    assert.ok(question.prompt.length > 20, question.id);
    assert.ok(question.solution.length >= 2, question.id);
    assert.ok(question.selfReview.length >= 2, question.id);
    assert.equal("answer" in question, false, question.id);
  }
});
