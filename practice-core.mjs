const metadata = (familyId, learningObjective, solutionRoutes, answerContract) => ({
  familyId,
  learningObjective,
  courseVersion: "NSW-S6-MA-2024",
  solutionRoutes,
  answerContract,
  provenance: "PRI_AUTHORED",
  rightsState: "first-party-original",
  admissionState: "staged-practice-only"
});

export const PRACTICE_SET = [
  {
    id: "logarithm-equation",
    ...metadata("logarithms-domain", "Combine logarithms and apply domain restrictions to candidate roots.", ["logarithm product identity", "quadratic equation", "domain check"], "Exact real solution; include only roots in the stated domain."),
    title: "Solve a logarithmic equation",
    type: "short-response",
    prompt: "For x > 1, solve ln(x - 1) + ln(x + 1) = ln 8. Enter the exact value of x.",
    hint: "Combine the logarithms, then check the domain before accepting a root.",
    selfReview: [
      "I used x > 1 to preserve the logarithm domain.",
      "I combined the logarithms and solved x² − 1 = 8.",
      "I rejected x = −3 and selected x = 3."
    ],
    solution: [
      { title: "Use the product rule", body: "The domain condition x > 1 makes both logarithms defined. Combine them: ln((x - 1)(x + 1)) = ln 8." },
      { title: "Solve the equation", body: "Since the logarithms have the same base, (x - 1)(x + 1) = 8. Thus x² - 1 = 8, so x² = 9 and x = ±3." },
      { title: "Apply the domain", body: "Only x = 3 satisfies x > 1. The exact answer is 3." }
    ]
  },
  {
    id: "product-rule",
    ...metadata("differentiation-rules", "Differentiate a product and evaluate the derivative at a specified input.", ["product rule", "substitution"], "Exact numerical derivative value."),
    title: "Differentiate a product",
    type: "short-response",
    prompt: "Let f(x) = (x² + 1)e^(−x). Find f′(0).",
    hint: "Use the product rule; the derivative of e^(−x) is −e^(−x).",
    selfReview: [
      "I used the product rule for the two factors.",
      "I differentiated e^(−x) as −e^(−x).",
      "I substituted x = 0 to evaluate f′(0)."
    ],
    solution: [
      { title: "Differentiate each factor", body: "f′(x) = 2x e^(−x) + (x² + 1)(−e^(−x))." },
      { title: "Substitute x = 0", body: "f′(0) = 0 − 1 = −1." }
    ]
  },
  {
    id: "stationary-points",
    ...metadata("stationary-points", "Locate stationary points of a polynomial and classify them using the second derivative.", ["factor the first derivative", "second-derivative test"], "Coordinates and local classification for every stationary point."),
    title: "Find and classify stationary points",
    type: "written",
    prompt: "For f(x) = x³ − 3x² − 9x + 4, find the coordinates of both stationary points and classify each as a local maximum or minimum.",
    hint: "Find the roots of f′(x), evaluate f at each root, then use f″ to classify them.",
    selfReview: [
      "I differentiated f(x) and solved f′(x) = 0.",
      "I substituted both x-values into f(x) to find the coordinates.",
      "I used the sign of f″ at each point to classify it."
    ],
    solution: [
      { title: "Find the stationary x-values", body: "f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1). Therefore x = −1 or x = 3." },
      { title: "Find the coordinates", body: "f(−1) = 9 and f(3) = −23, so the stationary points are (−1, 9) and (3, −23)." },
      { title: "Classify each point", body: "f″(x) = 6x − 6. Since f″(−1) = −12 < 0, (−1, 9) is a local maximum. Since f″(3) = 12 > 0, (3, −23) is a local minimum." }
    ]
  },
  {
    id: "tangent-line",
    ...metadata("tangent-lines", "Use a derivative and a point on a curve to determine a tangent line.", ["differentiate", "point-slope form"], "Equation of the tangent at the specified input."),
    title: "Find a tangent to a logarithmic curve",
    type: "written",
    prompt: "The curve is y = ln x + x for x > 0. Find the equation of its tangent at x = 1.",
    hint: "Find the point on the curve and the gradient there, then use point-slope form.",
    selfReview: [
      "I evaluated the curve to find the point at x = 1.",
      "I differentiated the curve and evaluated the gradient at x = 1.",
      "I used point-slope form and simplified the line equation."
    ],
    solution: [
      { title: "Find the point", body: "At x = 1, y = ln 1 + 1 = 1. The tangent passes through (1, 1)." },
      { title: "Find the gradient", body: "dy/dx = 1/x + 1, so the gradient at x = 1 is 2." },
      { title: "Write the tangent", body: "Using y − 1 = 2(x − 1), the tangent is y = 2x − 1." }
    ]
  },
  {
    id: "chain-rule-value",
    ...metadata("differentiation-rules", "Apply the chain rule to a composite polynomial expression and evaluate at a point.", ["chain rule", "substitution"], "Exact integer value of the derivative."),
    title: "Apply the chain rule",
    type: "short-response",
    prompt: "Let p(x) = (3x² + 1)⁴. Find p′(1).",
    hint: "Differentiate the outer fourth power first, then multiply by the derivative of the inner expression.",
    selfReview: [
      "I differentiated the outer power using the chain rule.",
      "I multiplied by the derivative of 3x² + 1.",
      "I evaluated the result at x = 1."
    ],
    solution: [
      { title: "Differentiate the composite", body: "p′(x) = 4(3x² + 1)³ · 6x = 24x(3x² + 1)³." },
      { title: "Evaluate at x = 1", body: "p′(1) = 24 · 4³ = 24 · 64 = 1536." }
    ]
  },
  {
    id: "sine-equation-interval",
    ...metadata("trigonometric-equations", "Solve a basic sine equation by identifying all unit-circle angles in a specified interval.", ["unit-circle values", "interval check"], "All distinct angles in radians in [0, 2π); do not include an endpoint twice."),
    title: "Solve a sine equation on an interval",
    type: "written",
    prompt: "Solve 2 sin θ = √3 for 0 ≤ θ < 2π.",
    hint: "Find the reference angle and include every angle in the stated interval where sine is positive.",
    selfReview: [
      "I found the reference angle from sin θ = √3/2.",
      "I listed every matching angle in the stated interval.",
      "I checked that the right endpoint is excluded."
    ],
    solution: [
      { title: "Find the reference angle", body: "Dividing by 2 gives sin θ = √3/2. The reference angle is π/3." },
      { title: "List the interval solutions", body: "Sine is positive in the first and second quadrants, so θ = π/3 or θ = 2π/3. Both lie in 0 ≤ θ < 2π." }
    ]
  },
  {
    id: "definite-polynomial-integral",
    ...metadata("definite-integration", "Evaluate a definite integral of a polynomial using an antiderivative.", ["find an antiderivative", "evaluate upper minus lower"], "Exact value of the definite integral."),
    title: "Evaluate a definite integral",
    type: "short-response",
    prompt: "Evaluate ∫₁³ (2x + 1) dx.",
    hint: "Find an antiderivative, then evaluate it at the upper bound and subtract its value at the lower bound.",
    selfReview: [
      "I found an antiderivative of 2x + 1.",
      "I substituted both integration bounds.",
      "I evaluated upper bound minus lower bound."
    ],
    solution: [
      { title: "Find an antiderivative", body: "An antiderivative is F(x) = x² + x." },
      { title: "Apply the bounds", body: "F(3) − F(1) = (9 + 3) − (1 + 1) = 12 − 2 = 10." }
    ]
  },
  {
    id: "rational-function-inverse",
    ...metadata("inverse-functions", "Find the inverse of a rational function and state its domain from the original range.", ["interchange input and output", "solve for the original input", "range restriction"], "Inverse rule and its domain; exclude the value that makes its denominator zero."),
    title: "Find a rational function's inverse",
    type: "written",
    prompt: "For g(x) = (2x − 3)/(x + 1), find g⁻¹(x) and state its domain.",
    hint: "Write y = g(x), interchange x and y, then solve for y. Note the value the original function cannot output.",
    selfReview: [
      "I interchanged the input and output variables.",
      "I rearranged the equation to isolate the inverse output.",
      "I excluded the value outside the original function's range."
    ],
    solution: [
      { title: "Interchange input and output", body: "Write y = (2x − 3)/(x + 1), then swap x and y: x = (2y − 3)/(y + 1)." },
      { title: "Solve for y", body: "x(y + 1) = 2y − 3, so (x − 2)y = −x − 3. Thus y = (x + 3)/(2 − x)." },
      { title: "State the inverse domain", body: "The denominator cannot be zero, so g⁻¹(x) = (x + 3)/(2 − x) for x ≠ 2." }
    ]
  },
  {
    id: "conditional-tile-probability",
    ...metadata("conditional-probability", "Calculate a conditional probability by restricting the equally likely outcomes to those satisfying the condition.", ["restrict the sample space", "count favourable outcomes"], "Exact probability as a fraction in lowest terms."),
    title: "Use a restricted sample space",
    type: "short-response",
    prompt: "Five equally likely tiles are numbered 1 to 5. One tile is selected. Given that its number is greater than 2, find the probability that the number is even.",
    hint: "First list only the outcomes allowed by the given condition.",
    selfReview: [
      "I restricted the possible outcomes to 3, 4 and 5.",
      "I counted the even outcomes within that restricted set.",
      "I gave the probability as a simplified fraction."
    ],
    solution: [
      { title: "Restrict the sample space", body: "Given a number greater than 2, the possible outcomes are {3, 4, 5}." },
      { title: "Count the favourable outcomes", body: "Only 4 is even, so the conditional probability is 1/3." }
    ]
  },
  {
    id: "exponential-equation",
    ...metadata("exponential-equations", "Solve an exponential equation by rewriting both sides with a common base.", ["express powers with base 2", "equate exponents", "solve a linear equation"], "Exact rational solution."),
    title: "Solve an exponential equation",
    type: "short-response",
    prompt: "Solve 4^(x + 1) = 8^(2x − 1).",
    hint: "Rewrite 4 and 8 as powers of 2.",
    selfReview: [
      "I rewrote both sides using a common base.",
      "I equated the exponents because the base is the same.",
      "I solved the resulting linear equation."
    ],
    solution: [
      { title: "Use a common base", body: "The equation becomes 2^(2x + 2) = 2^(6x − 3)." },
      { title: "Equate and solve", body: "Thus 2x + 2 = 6x − 3, so 5 = 4x and x = 5/4." }
    ]
  }
];

export const TOPIC_NOTES = [
  { id: "logs-exponentials", familyIds: ["logarithms-domain", "exponential-equations"], title: "Logarithms and exponentials", body: "When combining logarithms, check each original argument's domain and reject roots outside it. For exponential equations, rewrite both sides with a shared base before equating exponents." },
  { id: "functions-inverses", familyIds: ["inverse-functions"], title: "Functions and inverses", body: "An inverse exchanges input and output. Solve for the original input, then restrict the inverse's domain to values the original function can output." },
  { id: "differentiation", familyIds: ["differentiation-rules", "stationary-points", "tangent-lines"], title: "Differentiation", body: "Product and chain rules organize derivatives. Stationary points satisfy f′(x) = 0; classify them with derivative behaviour and evaluate the function for their coordinates." },
  { id: "trigonometry", familyIds: ["trigonometric-equations"], title: "Trigonometric equations", body: "Use unit-circle values and periodicity. List all solutions in the stated interval and respect whether its endpoints are included." },
  { id: "integration", familyIds: ["definite-integration"], title: "Definite integration", body: "For an antiderivative F, the definite integral from a to b is F(b) − F(a). Keep the order of the bounds when evaluating." },
  { id: "probability", familyIds: ["conditional-probability"], title: "Conditional probability", body: "A condition restricts the sample space. Count favourable outcomes relative to the reduced set, not the original set." }
];

export const MAX_RESPONSE_LENGTH = 2000;

export function createPracticeProgress() {
  return { answers: {}, revealed: {}, reviewed: {}, activeSession: null };
}

export function createPracticeSession(topicId) {
  const topic = TOPIC_NOTES.find(note => note.id === topicId);
  if (!topic) return null;
  const questionIds = PRACTICE_SET
    .filter(question => topic.familyIds.includes(question.familyId))
    .map(question => question.id);
  if (questionIds.length === 0) return null;
  return { topicId, questionIds, currentIndex: 0 };
}

export function restorePracticeSession(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const expected = createPracticeSession(raw.topicId);
  if (!expected || !Array.isArray(raw.questionIds) ||
      raw.questionIds.length !== expected.questionIds.length ||
      raw.questionIds.some((id, index) => id !== expected.questionIds[index]) ||
      !Number.isInteger(raw.currentIndex) ||
      raw.currentIndex < 0 || raw.currentIndex >= expected.questionIds.length) return null;
  return { ...expected, currentIndex: raw.currentIndex };
}

export function movePracticeSession(session, offset) {
  const restored = restorePracticeSession(session);
  if (!restored || !Number.isInteger(offset)) return restored;
  return {
    ...restored,
    currentIndex: Math.max(0, Math.min(restored.questionIds.length - 1, restored.currentIndex + offset))
  };
}

export function restorePracticeProgress(raw) {
  const restored = createPracticeProgress();
  if (!raw || typeof raw !== "object") return restored;
  for (const question of PRACTICE_SET) {
    const response = raw.answers?.[question.id];
    if (typeof response === "string") {
      restored.answers[question.id] = response.slice(0, MAX_RESPONSE_LENGTH);
    }
    for (const key of ["revealed", "reviewed"]) {
      if (typeof raw[key]?.[question.id] === "boolean") restored[key][question.id] = raw[key][question.id];
    }
  }
  restored.activeSession = restorePracticeSession(raw.activeSession);
  return restored;
}

export function savePracticeResponse(progress, questionId, response) {
  if (!PRACTICE_SET.some(question => question.id === questionId)) return progress;
  return {
    ...progress,
    answers: {
      ...progress.answers,
      [questionId]: String(response ?? "").slice(0, MAX_RESPONSE_LENGTH)
    }
  };
}
