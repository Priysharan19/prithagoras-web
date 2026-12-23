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
  },
  {
    id: "arithmetic-sequence-term",
    ...metadata("arithmetic-sequences", "Use a constant difference to determine a specified term of an arithmetic sequence.", ["identify the first term and common difference", "substitute into the nth-term rule"], "Exact value of the requested term."),
    title: "Find a term in an arithmetic sequence",
    type: "short-response",
    prompt: "An arithmetic sequence begins 7, 4, 1, … . Find its 12th term.",
    hint: "Use aₙ = a₁ + (n − 1)d and keep the negative common difference.",
    selfReview: [
      "I identified the first term as 7 and the common difference as −3.",
      "I used 11 common-difference steps to reach the 12th term.",
      "I checked the sign of the resulting term."
    ],
    solution: [
      { title: "Identify the sequence rule", body: "The first term is 7 and the common difference is 4 − 7 = −3." },
      { title: "Substitute n = 12", body: "a₁₂ = 7 + (12 − 1)(−3) = 7 − 33 = −26." }
    ]
  },
  {
    id: "arithmetic-series-sum",
    ...metadata("arithmetic-series", "Find the number of terms and sum a finite arithmetic sequence.", ["count the terms from the common difference", "use the first-last term sum rule"], "Exact sum of all listed terms."),
    title: "Sum an arithmetic sequence",
    type: "short-response",
    prompt: "Find the sum 4 + 7 + 10 + ⋯ + 40.",
    hint: "First determine how many terms reach 40, then use Sₙ = n(first + last)/2.",
    selfReview: [
      "I confirmed the common difference is 3.",
      "I counted 13 terms, including both endpoints.",
      "I used the first and last terms in the sum formula."
    ],
    solution: [
      { title: "Count the terms", body: "The nth term is 4 + 3(n − 1). Setting this equal to 40 gives n = 13." },
      { title: "Apply the arithmetic sum rule", body: "S₁₃ = 13(4 + 40)/2 = 13 × 22 = 286." }
    ]
  },
  {
    id: "geometric-series-sum",
    ...metadata("geometric-series", "Sum a finite geometric sequence using its common ratio.", ["identify the first term and common ratio", "apply the finite geometric sum formula"], "Exact integer sum of the specified terms."),
    title: "Sum a geometric sequence",
    type: "short-response",
    prompt: "A geometric sequence begins 3, 6, 12, … . Find the sum of its first 7 terms.",
    hint: "The common ratio is 2. Use Sₙ = a(rⁿ − 1)/(r − 1) when r is not 1.",
    selfReview: [
      "I identified the first term as 3 and common ratio as 2.",
      "I used seven terms in the finite-sum formula.",
      "I distinguished the sum from the seventh term."
    ],
    solution: [
      { title: "Identify the common ratio", body: "Each term is twice the previous term, so a = 3 and r = 2." },
      { title: "Use the finite geometric sum", body: "S₇ = 3(2⁷ − 1)/(2 − 1) = 3 × 127 = 381." }
    ]
  },
  {
    id: "composite-function-domain",
    ...metadata("function-composition", "Compose a square-root function with a polynomial and determine the composite domain.", ["substitute one function into the other", "apply the square-root domain condition"], "Simplified composite rule and its real domain."),
    title: "Compose functions and find the domain",
    type: "written",
    prompt: "Let f(x) = √(2x − 1) and g(x) = x² + 2. Find (f ∘ g)(x) and state its real domain.",
    hint: "Substitute g(x) into f, then check where the expression under the square root is non-negative.",
    selfReview: [
      "I substituted x² + 2 everywhere the input of f appears.",
      "I simplified the radicand before checking its sign.",
      "I stated the domain using all real inputs that work."
    ],
    solution: [
      { title: "Form the composite", body: "(f ∘ g)(x) = f(x² + 2) = √(2(x² + 2) − 1) = √(2x² + 3)." },
      { title: "Check the real domain", body: "Since x² ≥ 0, 2x² + 3 ≥ 3 > 0 for every real x. The domain is all real numbers." }
    ]
  },
  {
    id: "quadratic-transformation",
    ...metadata("quadratic-transformations", "Read a translated and reflected quadratic form to identify its vertex, range and intercepts.", ["read vertex form", "solve the zero equation", "interpret the leading coefficient"], "Vertex, range and both x-intercepts."),
    title: "Interpret a transformed quadratic",
    type: "written",
    prompt: "For y = −2(x − 3)² + 8, state the vertex and range, then find both x-intercepts.",
    hint: "The expression is in vertex form. Set y = 0 to find the intercepts.",
    selfReview: [
      "I read the vertex directly from the translated-square form.",
      "I used the negative leading coefficient to determine the range direction.",
      "I solved the zero equation and found both intercepts."
    ],
    solution: [
      { title: "Read the vertex and range", body: "The vertex is (3, 8). The negative coefficient means the parabola opens downward, so its range is y ≤ 8." },
      { title: "Find the x-intercepts", body: "Set 0 = −2(x − 3)² + 8. Then (x − 3)² = 4, giving x = 1 or x = 5. The intercepts are (1, 0) and (5, 0)." }
    ]
  },
  {
    id: "cosine-rule-length",
    ...metadata("cosine-rule-applications", "Use the cosine rule to find a side opposite a known included angle.", ["identify the included angle", "substitute into the cosine rule", "simplify the exact length"], "Exact positive length in the same units as the given sides."),
    title: "Find a side using the cosine rule",
    type: "short-response",
    prompt: "Two sides of a triangle have lengths 5 cm and 7 cm, with an included angle of 60°. Find the length of the third side exactly.",
    hint: "For the side c opposite the included angle C, use c² = a² + b² − 2ab cos C.",
    selfReview: [
      "I used the included angle between the two known sides.",
      "I substituted cos 60° = 1/2 into the cosine rule.",
      "I took the positive square root for a length."
    ],
    solution: [
      { title: "Apply the cosine rule", body: "Let c be the side opposite 60°. Then c² = 5² + 7² − 2(5)(7)cos 60°." },
      { title: "Simplify the length", body: "c² = 25 + 49 − 35 = 39, so the third side is √39 cm." }
    ]
  },
  {
    id: "triangle-area-sine",
    ...metadata("triangle-area-applications", "Calculate triangle area from two side lengths and their included angle.", ["identify the included angle", "apply one-half ab sin C"], "Exact area in square units."),
    title: "Find a triangle's area from two sides",
    type: "short-response",
    prompt: "A triangle has two sides of lengths 8 cm and 5 cm with an included angle of 30°. Find its area.",
    hint: "Use Area = ½ab sin C, where C is the angle between the given sides.",
    selfReview: [
      "I used the angle between the two given sides.",
      "I substituted sin 30° = 1/2.",
      "I included square centimetres in the result."
    ],
    solution: [
      { title: "Use the included-angle area rule", body: "Area = ½(8)(5)sin 30°." },
      { title: "Evaluate", body: "Area = 20 × ½ = 10 cm²." }
    ]
  },
  {
    id: "radian-sector-measures",
    ...metadata("radian-sector-measures", "Relate sector arc length and area to radius and angle measured in radians.", ["use s = rθ for arc length", "use A = ½r²θ for sector area"], "Arc length and sector area in exact form and appropriate units."),
    title: "Calculate arc length and sector area",
    type: "short-response",
    prompt: "A sector has radius 6 cm and central angle 2/3 radians. Find its arc length and area.",
    hint: "For a radian angle, use s = rθ and A = ½r²θ.",
    selfReview: [
      "I used the angle in radians in both formulas.",
      "I calculated arc length as rθ.",
      "I calculated sector area as half of r²θ."
    ],
    solution: [
      { title: "Find the arc length", body: "s = rθ = 6 × 2/3 = 4 cm." },
      { title: "Find the sector area", body: "A = ½r²θ = ½ × 36 × 2/3 = 12 cm²." }
    ]
  },
  {
    id: "binomial-exactly-two",
    ...metadata("binomial-probability", "Evaluate an exact binomial probability using combinations and independent trial probabilities.", ["identify n, p and the requested count", "apply the binomial probability rule"], "Probability as a decimal between 0 and 1."),
    title: "Find an exact binomial probability",
    type: "short-response",
    prompt: "A component independently fails a test with probability 0.2. In a group of 5 components, find the probability that exactly 2 fail.",
    hint: "Choose which 2 fail, then multiply by the probability of that arrangement.",
    selfReview: [
      "I identified n = 5, p = 0.2 and the requested count as 2.",
      "I included the number of ways to choose which two fail.",
      "I used the probability of three successes and two failures."
    ],
    solution: [
      { title: "Set up the binomial term", body: "P(X = 2) = C(5, 2)(0.2)²(0.8)³." },
      { title: "Evaluate", body: "P(X = 2) = 10 × 0.04 × 0.512 = 0.2048." }
    ]
  },
  {
    id: "binomial-mean-variance",
    ...metadata("binomial-statistics", "Determine the mean and variance of a binomial random variable from its parameters.", ["identify n and p", "use the binomial mean and variance formulas"], "Mean and variance as exact numerical values."),
    title: "Find a binomial mean and variance",
    type: "short-response",
    prompt: "A random variable X has a binomial distribution with n = 12 and success probability p = 0.25. Find its mean and variance.",
    hint: "For a binomial variable, E(X) = np and Var(X) = np(1 − p).",
    selfReview: [
      "I used the same n and p for both quantities.",
      "I multiplied by 1 − p when finding the variance.",
      "I kept mean and variance labelled separately."
    ],
    solution: [
      { title: "Find the mean", body: "E(X) = np = 12 × 0.25 = 3." },
      { title: "Find the variance", body: "Var(X) = np(1 − p) = 12 × 0.25 × 0.75 = 2.25." }
    ]
  },
  {
    id: "without-replacement-one-each",
    ...metadata("without-replacement-probability", "Count equally likely unordered selections to find a probability without replacement.", ["count favourable colour pairs", "count all unordered pairs", "simplify the ratio"], "Probability as a reduced fraction."),
    title: "Count pairs drawn without replacement",
    type: "short-response",
    prompt: "A bag contains 5 green and 4 yellow counters. Two counters are selected together without replacement. Find the probability of selecting one of each colour.",
    hint: "Count green-yellow pairs, then divide by the total number of pairs from 9 counters.",
    selfReview: [
      "I treated the two-counter selection as unordered.",
      "I counted 5 × 4 favourable mixed-colour pairs.",
      "I divided by the total C(9, 2) possible pairs and simplified."
    ],
    solution: [
      { title: "Count favourable pairs", body: "There are 5 × 4 = 20 pairs containing one green and one yellow counter." },
      { title: "Count all pairs", body: "There are C(9, 2) = 36 pairs in total. The probability is 20/36 = 5/9." }
    ]
  },
  {
    id: "compound-growth",
    ...metadata("compound-growth", "Model annual compound growth and round a final monetary amount to cents.", ["identify principal, rate and number of periods", "apply the compound growth formula", "round currency"], "Final balance rounded to the nearest cent."),
    title: "Calculate compound growth",
    type: "short-response",
    prompt: "An account contains $1,200 and earns 4% interest per year, compounded annually. Find the balance after 3 years, to the nearest cent.",
    hint: "Use A = P(1 + r)ⁿ with r written as a decimal.",
    selfReview: [
      "I converted 4% to 0.04.",
      "I used three annual compounding periods.",
      "I rounded the final balance, not an intermediate amount, to cents."
    ],
    solution: [
      { title: "Substitute the growth values", body: "A = 1200(1 + 0.04)³ = 1200(1.04)³." },
      { title: "Evaluate and round", body: "A = 1200 × 1.124864 = $1,349.8368, which rounds to $1,349.84." }
    ]
  },
  {
    id: "annuity-future-value",
    ...metadata("annuity-future-value", "Find the accumulated value of equal end-of-period deposits earning compound interest.", ["identify deposit timing and number of periods", "sum the accumulated deposits", "round currency"], "Future value rounded to the nearest cent."),
    title: "Find the value of regular deposits",
    type: "short-response",
    prompt: "At the end of each year, $500 is deposited into an account earning 5% interest per year. Find the account value immediately after the fourth deposit, to the nearest cent.",
    hint: "The first deposit earns interest for three years and the fourth deposit earns none before the valuation time.",
    selfReview: [
      "I accounted for end-of-year deposit timing.",
      "I accumulated the four deposits for 3, 2, 1 and 0 years.",
      "I rounded the final amount to cents."
    ],
    solution: [
      { title: "Accumulate each deposit", body: "Immediately after the fourth deposit, the value is 500(1.05)³ + 500(1.05)² + 500(1.05) + 500." },
      { title: "Evaluate the geometric sum", body: "This is 500[(1.05)⁴ − 1]/0.05 = $2,155.0625, which rounds to $2,155.06." }
    ]
  },
  {
    id: "garden-area-maximum",
    ...metadata("calculus-optimisation", "Use a derivative to maximise the area of a rectangle under a linear constraint.", ["express the area in one variable", "differentiate and find a critical point", "check it is a maximum and interpret dimensions"], "Dimensions and maximum area with units."),
    title: "Maximise a fenced garden's area",
    type: "written",
    prompt: "A rectangular garden is built against a straight wall, so fencing is needed for only the other three sides. There are 24 m of fencing. Find the dimensions that give the greatest area.",
    hint: "If each perpendicular side has length x, the third fenced side has length 24 − 2x.",
    selfReview: [
      "I used the fencing constraint to express the third side in terms of x.",
      "I differentiated the area function and solved for a stationary point.",
      "I checked the stationary point gives a maximum and stated both dimensions."
    ],
    solution: [
      { title: "Write the area as a function", body: "Let x be each side perpendicular to the wall. The remaining side is 24 − 2x, so A(x) = x(24 − 2x) = 24x − 2x², for 0 < x < 12." },
      { title: "Find and classify the stationary point", body: "A′(x) = 24 − 4x = 0 gives x = 6. Since A″(x) = −4 < 0, this is a maximum." },
      { title: "State the dimensions and area", body: "The side along the wall is 24 − 2(6) = 12 m. The maximum area is 6 × 12 = 72 m²." }
    ]
  }
];

export const TOPIC_NOTES = [
  { id: "logs-exponentials", familyIds: ["logarithms-domain", "exponential-equations"], title: "Logarithms and exponentials", body: "When combining logarithms, check each original argument's domain and reject roots outside it. For exponential equations, rewrite both sides with a shared base before equating exponents." },
  { id: "functions-inverses", familyIds: ["inverse-functions"], title: "Functions and inverses", body: "An inverse exchanges input and output. Solve for the original input, then restrict the inverse's domain to values the original function can output." },
  { id: "differentiation", familyIds: ["differentiation-rules", "stationary-points", "tangent-lines"], title: "Differentiation", body: "Product and chain rules organize derivatives. Stationary points satisfy f′(x) = 0; classify them with derivative behaviour and evaluate the function for their coordinates." },
  { id: "trigonometry", familyIds: ["trigonometric-equations"], title: "Trigonometric equations", body: "Use unit-circle values and periodicity. List all solutions in the stated interval and respect whether its endpoints are included." },
  { id: "integration", familyIds: ["definite-integration"], title: "Definite integration", body: "For an antiderivative F, the definite integral from a to b is F(b) − F(a). Keep the order of the bounds when evaluating." },
  { id: "probability", familyIds: ["conditional-probability"], title: "Conditional probability", body: "A condition restricts the sample space. Count favourable outcomes relative to the reduced set, not the original set." },
  { id: "sequences-series", familyIds: ["arithmetic-sequences", "arithmetic-series", "geometric-series"], title: "Sequences and series", body: "Arithmetic sequences change by a constant difference; geometric sequences change by a constant ratio. A finite series is a sum of terms, so distinguish its sum rule from the nth-term rule." },
  { id: "function-transformations", familyIds: ["function-composition", "quadratic-transformations"], title: "Composition and transformations", body: "For a composite, substitute one rule into the other and check the resulting domain. Vertex form makes a quadratic's translation, turning point and opening direction visible." },
  { id: "trigonometric-applications", familyIds: ["cosine-rule-applications", "triangle-area-applications", "radian-sector-measures"], title: "Trigonometric applications", body: "Use the cosine rule for a side opposite a known included angle, and one-half ab sin C for triangle area. Radian angles also give arc length rθ and sector area one-half r²θ." },
  { id: "probability-statistics", familyIds: ["binomial-probability", "binomial-statistics", "without-replacement-probability"], title: "Probability and distributions", body: "Binomial models require a fixed number of independent trials with a common success probability. Without replacement, count outcomes from the changing finite sample space." },
  { id: "financial-mathematics", familyIds: ["compound-growth", "annuity-future-value"], title: "Financial mathematics", body: "Compound growth applies the rate once per period. For regular deposits, account for when each payment is made before deciding how many periods of interest it earns." },
  { id: "calculus-applications", familyIds: ["calculus-optimisation"], title: "A calculus application", body: "Translate a constraint into one variable, form the quantity to optimise, and use derivative behaviour to classify a stationary point before interpreting it in context." }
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
