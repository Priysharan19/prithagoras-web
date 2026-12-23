export const PRACTICE_SET = [
  {
    id: "logarithm-equation",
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
  }
];

export const MAX_RESPONSE_LENGTH = 2000;

export function createPracticeProgress() {
  return { answers: {}, revealed: {}, reviewed: {} };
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
