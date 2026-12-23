import test from "node:test";
import assert from "node:assert/strict";
import * as practiceCore from "../practice-core.mjs";

const { PRACTICE_SET, TOPIC_NOTES, MAX_RESPONSE_LENGTH, createPracticeProgress, createPracticeSession, movePracticeSession, restorePracticeProgress, restorePracticeSession, savePracticeResponse } = practiceCore;
const byId = id => PRACTICE_SET.find(question => question.id === id);
const solutionText = id => byId(id).solution.map(step => step.body).join(" ");

test("the selective set has ten original questions, topic notes and staged provenance metadata", () => {
  assert.equal(PRACTICE_SET.length, 10);
  assert.equal(PRACTICE_SET.filter(question => question.type === "short-response").length, 6);
  assert.equal(PRACTICE_SET.filter(question => question.type === "written").length, 4);
  assert.equal(TOPIC_NOTES.length, 6);
  assert.equal(new Set(PRACTICE_SET.map(question => question.id)).size, PRACTICE_SET.length);
  assert.equal("checkNumericAnswer" in practiceCore, false);
  for (const question of PRACTICE_SET) {
    assert.ok(question.id && question.familyId, question.id);
    assert.ok(question.learningObjective && question.courseVersion === "NSW-S6-MA-2024", question.id);
    assert.ok(question.solutionRoutes.length > 0 && question.answerContract, question.id);
    assert.equal(question.provenance, "PRI_AUTHORED");
    assert.equal(question.rightsState, "first-party-original");
    assert.equal(question.admissionState, "staged-practice-only");
    assert.ok(question.prompt.length > 20, question.id);
    assert.ok(question.solution.length >= 2, question.id);
    assert.ok(question.selfReview.length >= 2, question.id);
    assert.equal("answer" in question, false, question.id);
  }
  for (const note of TOPIC_NOTES) {
    assert.ok(note.title && note.body, note.id);
    assert.ok(note.familyIds.every(familyId => PRACTICE_SET.some(question => question.familyId === familyId)), note.id);
  }
});

test("answer-bearing solutions match independent exact mathematical checks", () => {
  const logarithmRoots = [-Math.sqrt(9), Math.sqrt(9)].filter(root => root > 1);
  assert.deepEqual(logarithmRoots, [3]);
  assert.match(solutionText("logarithm-equation"), /exact answer is 3/);

  const productDerivativeAtZero = 2 * 0 * Math.exp(0) - (0 ** 2 + 1) * Math.exp(0);
  assert.equal(productDerivativeAtZero, -1);
  assert.match(solutionText("product-rule"), /f′\(0\) = 0 − 1 = −1/);

  const f = x => x ** 3 - 3 * x ** 2 - 9 * x + 4;
  const fPrime = x => 3 * x ** 2 - 6 * x - 9;
  const fDoublePrime = x => 6 * x - 6;
  assert.deepEqual([-1, 3].map(x => [fPrime(x), f(x), Math.sign(fDoublePrime(x))]), [[0, 9, -1], [0, -23, 1]]);
  assert.match(solutionText("stationary-points"), /\(−1, 9\).*local maximum.*\(3, −23\).*local minimum/);

  const tangentGradient = 1 / 1 + 1;
  assert.equal(tangentGradient, 2);
  assert.equal(2 * 1 - 1, 1);
  assert.match(solutionText("tangent-line"), /y = 2x − 1/);

  const chainDerivativeAtOne = 4 * (3 * 1 ** 2 + 1) ** 3 * 6 * 1;
  assert.equal(chainDerivativeAtOne, 1536);
  assert.match(solutionText("chain-rule-value"), /p′\(1\).*1536/);

  for (const angle of [Math.PI / 3, 2 * Math.PI / 3]) assert.ok(Math.abs(Math.sin(angle) - Math.sqrt(3) / 2) < 1e-12);
  assert.match(solutionText("sine-equation-interval"), /θ = π\/3 or θ = 2π\/3/);

  const antiderivative = x => x ** 2 + x;
  assert.equal(antiderivative(3) - antiderivative(1), 10);
  assert.match(solutionText("definite-polynomial-integral"), /= 10\./);

  const g = x => (2 * x - 3) / (x + 1);
  const inverse = y => (y + 3) / (2 - y);
  for (const x of [0, 1, 3, 5]) assert.ok(Math.abs(inverse(g(x)) - x) < 1e-12);
  assert.match(solutionText("rational-function-inverse"), /y = \(x \+ 3\)\/\(2 − x\).*x ≠ 2/);

  const conditionalOutcomes = [3, 4, 5];
  assert.equal(conditionalOutcomes.filter(value => value % 2 === 0).length / conditionalOutcomes.length, 1 / 3);
  assert.match(solutionText("conditional-tile-probability"), /probability is 1\/3/);

  const exponentialSolution = 5 / 4;
  assert.equal(2 * exponentialSolution + 2, 6 * exponentialSolution - 3);
  assert.match(solutionText("exponential-equation"), /x = 5\/4/);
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

test("topic sessions contain only their original questions and move within finite bounds", () => {
  for (const topic of TOPIC_NOTES) {
    const session = createPracticeSession(topic.id);
    const expectedIds = PRACTICE_SET
      .filter(question => topic.familyIds.includes(question.familyId))
      .map(question => question.id);
    assert.deepEqual(session.questionIds, expectedIds);
    assert.equal(session.currentIndex, 0);
    assert.equal(movePracticeSession(session, -1).currentIndex, 0);
    assert.equal(movePracticeSession(session, 1).currentIndex, Math.min(1, expectedIds.length - 1));
    assert.equal(movePracticeSession({ ...session, currentIndex: expectedIds.length - 1 }, 1).currentIndex, expectedIds.length - 1);
  }
  assert.equal(createPracticeSession("unknown-topic"), null);
});

test("active topic session resumes with its learner-selected position and rejects invalid stored state", () => {
  const session = createPracticeSession("differentiation");
  const advanced = movePracticeSession(session, 1);
  assert.equal(advanced.currentIndex, 1);
  assert.deepEqual(restorePracticeSession(advanced), advanced);

  const saved = { ...createPracticeProgress(), activeSession: advanced };
  const restored = restorePracticeProgress(JSON.parse(JSON.stringify(saved)));
  assert.deepEqual(restored.activeSession, advanced);
  assert.equal(restored.activeSession.questionIds[restored.activeSession.currentIndex], "stationary-points");

  assert.equal(restorePracticeSession({ topicId: "missing", questionIds: [], currentIndex: 0 }), null);
  assert.equal(restorePracticeSession({ ...advanced, questionIds: ["unknown-question"] }), null);
  assert.equal(restorePracticeSession({ ...advanced, currentIndex: 99 }), null);
  assert.equal(restorePracticeProgress({ activeSession: "invalid" }).activeSession, null);
  assert.equal(restorePracticeProgress({ activeSession: { ...advanced, currentIndex: -1 } }).activeSession, null);
});
