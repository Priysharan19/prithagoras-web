import test from "node:test";
import assert from "node:assert/strict";
import * as practiceCore from "../practice-core.mjs";

const { PRACTICE_SET, MAX_RESPONSE_LENGTH, createPracticeProgress, restorePracticeProgress, savePracticeResponse } = practiceCore;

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

test("private responses round-trip, stay within the supported questions and survive reload", () => {
  const first = createPracticeProgress();
  const withAnswer = savePracticeResponse(first, "logarithm-equation", "x = 3\nDomain: x > 1");
  const restored = restorePracticeProgress({
    ...withAnswer,
    revealed: { "logarithm-equation": true, unknown: true },
    reviewed: { "product-rule": true },
    answers: { ...withAnswer.answers, unknown: "ignored" }
  });
  assert.equal(restored.answers["logarithm-equation"], "x = 3\nDomain: x > 1");
  assert.equal(restored.revealed["logarithm-equation"], true);
  assert.equal(restored.reviewed["product-rule"], true);
  assert.equal("unknown" in restored.answers, false);
  assert.equal(savePracticeResponse(first, "unknown", "ignored"), first);
  assert.equal(restorePracticeProgress(null).answers["logarithm-equation"], undefined);
});

test("private response text is bounded without any correctness judgement", () => {
  const progress = savePracticeResponse(createPracticeProgress(), "product-rule", "a".repeat(MAX_RESPONSE_LENGTH + 1));
  assert.equal(progress.answers["product-rule"].length, MAX_RESPONSE_LENGTH);
  assert.equal("answer" in PRACTICE_SET[0], false);
  assert.equal("checkNumericAnswer" in practiceCore, false);
});
