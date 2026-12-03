/**
 * ============================================================================
 *  COMPREHENSIVE 5-CHAPTER ALGORITHMS EXAM BANK (30 QUESTIONS / 60 MARKS)
 *  Course: Design and Analysis of Algorithms — Al-Azhar University (FCAI)
 *  Supervised by: Eng. Mohamed Shosha
 *  Sources:
 *    1. Doctor's Official Algorithms Assignment (Parts A–G, Q1–Q15)
 *    2. Official Student Practical Tasks (Sections 1–3 & Lectures 1–5)
 *    3. Textbook Chapter 5 — Greedy Algorithms (pp. 41–54)
 * ============================================================================
 */

window.EXAM_CHAPTERS = [
  {
    id: 1,
    code: "Ch 1",
    title: "Growth Rates, Foundations & Primality Scaling",
    shortTitle: "Ch 1: Growth & Foundations",
    pages: "Doctor's Assignment Part A (Q1–Q2) · Student Task Part 1 & Q16",
    studyTip: "Review algorithm criteria, Primality O(N) vs O(√N), ordering growth functions, tricky pairs like log₂(n²) vs log₂ n and 2ⁿ vs 2^(n+1), and Euclid's GCD.",
    color: "#3b82f6"
  },
  {
    id: 2,
    code: "Ch 2",
    title: "Asymptotic Bounds & Non-Recursive Analysis",
    shortTitle: "Ch 2: Bounds & Counting",
    pages: "Doctor's Assignment Parts B & D (Q3–Q4, Q7–Q8) · Student Task Part 2",
    studyTip: "Practice formal O/Ω/Θ constants, line-by-line counts for Count_Evens / Is_Sorted / Reverse_Array / Find_Common_Elements, and constant inner-loop traps (k = 1..5).",
    color: "#8b5cf6"
  },
  {
    id: 3,
    code: "Ch 3",
    title: "Summations, Nested Loops & Recurrences",
    shortTitle: "Ch 3: Summations & Recurrences",
    pages: "Doctor's Assignment Parts C & E (Q5–Q6, Q9–Q10) · Student Task Parts 3–4",
    studyTip: "Practice arithmetic & odd-number summations, nested dependent loops, Geometric Recursion Trees (r>1 vs r<1), and Master Theorem cases (4T(n/2)+n, 2T(n/4)+n).",
    color: "#06b6d4"
  },
  {
    id: 4,
    code: "Ch 4",
    title: "Sorting, Searching & Partitioning Traces",
    shortTitle: "Ch 4: Sorting & Searching",
    pages: "Doctor's Assignment Part F (Q11–Q12) · Student Task Part 5 (Q17–Q19)",
    studyTip: "Re-trace Merge Sort on [38,12,27,5,49,16,31,8], Binary Search iterations & negative return −8, Selection Sort comparison invariance (15), and Lomuto Partition (q = 3).",
    color: "#f59e0b"
  },
  {
    id: 5,
    code: "Ch 5",
    title: "Greedy Algorithms (Knapsack, Prim MST, Activity Selection & Dijkstra)",
    shortTitle: "Ch 5: Greedy Algorithms",
    pages: "Doctor's Assignment Part G (Q13–Q15) · Textbook Ch 5 (pp. 41–54)",
    studyTip: "Master Fractional Knapsack ratios (50 kg → 255, 60 kg → 300), Prim's MST on both assignment graphs (total weight 13 each), Activity Selection (earliest finish time), and Dijkstra.",
    color: "#10b981"
  }
];

// ============================================================================
// THEME-AWARE SVG DIAGRAMS & TABLES (DARK + LIGHT MODE READY)
// ============================================================================

// Doctor's Assignment Q14 Part 1 Graph (Vertices A, B, C, D, E, F)
const DOCTOR_Q14_GRAPH1_SVG = `
<div class="visual-box">
  <div class="visual-caption">Doctor's Assignment — Weighted Undirected Graph Q14 (Part 1)</div>
  <svg viewBox="0 0 560 245" class="graph-svg" role="img" aria-label="Doctor Assignment Graph 1: A B C D E F">
    <g class="svg-edges" stroke-width="2.6">
      <line x1="75" y1="125" x2="185" y2="42" />   <!-- A-B (4) -->
      <line x1="75" y1="125" x2="185" y2="208" />  <!-- A-C (2) -->
      <line x1="185" y1="42" x2="185" y2="208" />  <!-- B-C (1) -->
      <line x1="185" y1="42" x2="310" y2="85" />   <!-- B-D (5) -->
      <line x1="185" y1="208" x2="310" y2="85" />  <!-- C-D (8) -->
      <line x1="185" y1="208" x2="395" y2="178" /> <!-- C-E (10) -->
      <line x1="310" y1="85" x2="395" y2="178" />  <!-- D-E (2) -->
      <line x1="310" y1="85" x2="495" y2="85" />   <!-- D-F (6) -->
      <line x1="395" y1="178" x2="495" y2="85" />  <!-- E-F (3) -->
    </g>
    <g class="svg-weights" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="115" y="68" width="24" height="20" rx="6"/><text x="127" y="83">4</text>
      <rect x="115" y="160" width="24" height="20" rx="6"/><text x="127" y="175">2</text>
      <rect x="173" y="115" width="24" height="20" rx="6"/><text x="185" y="130">1</text>
      <rect x="242" y="48" width="24" height="20" rx="6"/><text x="254" y="63">5</text>
      <rect x="240" y="132" width="24" height="20" rx="6"/><text x="252" y="147">8</text>
      <rect x="282" y="185" width="28" height="20" rx="6"/><text x="296" y="200">10</text>
      <rect x="342" y="124" width="24" height="20" rx="6"/><text x="354" y="139">2</text>
      <rect x="394" y="65" width="24" height="20" rx="6"/><text x="406" y="80">6</text>
      <rect x="438" y="128" width="24" height="20" rx="6"/><text x="450" y="143">3</text>
    </g>
    <g class="svg-nodes" font-family="Inter, Segoe UI, sans-serif" font-size="15" font-weight="800" text-anchor="middle">
      <circle cx="75" cy="125" r="20"/><text x="75" y="130">A</text>
      <circle cx="185" cy="42" r="20"/><text x="185" y="47">B</text>
      <circle cx="185" cy="208" r="20"/><text x="185" y="213">C</text>
      <circle cx="310" cy="85" r="20"/><text x="310" y="90">D</text>
      <circle cx="395" cy="178" r="20"/><text x="395" y="183">E</text>
      <circle cx="495" cy="85" r="20"/><text x="495" y="90">F</text>
    </g>
  </svg>
  <div class="visual-sub">Edges: (A–B: 4), (A–C: 2), (B–C: 1), (B–D: 5), (C–D: 8), (C–E: 10), (D–E: 2), (D–F: 6), (E–F: 3)</div>
</div>
`;

// Doctor's Assignment Q14 Part 2 Graph (Vertices A, B, C, D, E)
const DOCTOR_Q14_GRAPH2_SVG = `
<div class="visual-box">
  <div class="visual-caption">Doctor's Assignment — Weighted Undirected Graph Q14 (Part 2)</div>
  <svg viewBox="0 0 540 230" class="graph-svg" role="img" aria-label="Doctor Assignment Graph 2: A B C D E">
    <g class="svg-edges" stroke-width="2.6">
      <line x1="80" y1="115" x2="210" y2="38" />   <!-- A-B (3) -->
      <line x1="80" y1="115" x2="345" y2="115" />  <!-- A-C (6) -->
      <line x1="80" y1="115" x2="210" y2="195" />  <!-- A-D (5) -->
      <line x1="210" y1="38" x2="345" y2="115" />  <!-- B-C (2) -->
      <line x1="210" y1="38" x2="210" y2="195" />  <!-- B-D (4) -->
      <line x1="345" y1="115" x2="210" y2="195" /> <!-- C-D (1) -->
      <line x1="345" y1="115" x2="475" y2="115" /> <!-- C-E (7) -->
      <line x1="210" y1="195" x2="475" y2="115" /> <!-- D-E (8) -->
    </g>
    <g class="svg-weights" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="130" y="60" width="24" height="20" rx="6"/><text x="142" y="75">3</text>
      <rect x="155" y="105" width="24" height="20" rx="6"/><text x="167" y="120">6</text>
      <rect x="130" y="148" width="24" height="20" rx="6"/><text x="142" y="163">5</text>
      <rect x="272" y="60" width="24" height="20" rx="6"/><text x="284" y="75">2</text>
      <rect x="198" y="80" width="24" height="20" rx="6"/><text x="210" y="95">4</text>
      <rect x="272" y="148" width="24" height="20" rx="6"/><text x="284" y="163">1</text>
      <rect x="398" y="105" width="24" height="20" rx="6"/><text x="410" y="120">7</text>
      <rect x="342" y="152" width="24" height="20" rx="6"/><text x="354" y="167">8</text>
    </g>
    <g class="svg-nodes" font-family="Inter, Segoe UI, sans-serif" font-size="15" font-weight="800" text-anchor="middle">
      <circle cx="80" cy="115" r="20"/><text x="80" y="120">A</text>
      <circle cx="210" cy="38" r="20"/><text x="210" y="43">B</text>
      <circle cx="345" cy="115" r="20"/><text x="345" y="120">C</text>
      <circle cx="210" cy="195" r="20"/><text x="210" y="200">D</text>
      <circle cx="475" cy="115" r="20"/><text x="475" y="120">E</text>
    </g>
  </svg>
  <div class="visual-sub">Edges: (A–B: 3), (A–C: 6), (A–D: 5), (B–C: 2), (B–D: 4), (C–D: 1), (C–E: 7), (D–E: 8)</div>
</div>
`;

// Textbook Figure 5.1 Graph (Vertices A, B, C, D, E, F — Dijkstra)
const FIGURE_5_1_SVG = `
<div class="visual-box">
  <div class="visual-caption">Textbook Figure 5.1 — Weighted Undirected Graph (Vertices: A, B, C, D, E, F)</div>
  <svg viewBox="0 0 540 220" class="graph-svg" role="img" aria-label="Weighted graph A B C D E F">
    <g class="svg-edges" stroke-width="2.6">
      <line x1="75" y1="60" x2="215" y2="50" />
      <line x1="75" y1="60" x2="145" y2="170" />
      <line x1="215" y1="50" x2="365" y2="50" />
      <line x1="215" y1="50" x2="145" y2="170" />
      <line x1="365" y1="50" x2="310" y2="170" />
      <line x1="365" y1="50" x2="465" y2="120" />
      <line x1="145" y1="170" x2="310" y2="170" />
      <line x1="310" y1="170" x2="465" y2="120" />
    </g>
    <g class="svg-weights" font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="700" text-anchor="middle">
      <rect x="133" y="34" width="24" height="20" rx="6"/><text x="145" y="49">4</text>
      <rect x="86" y="108" width="24" height="20" rx="6"/><text x="98" y="123">2</text>
      <rect x="278" y="28" width="24" height="20" rx="6"/><text x="290" y="43">3</text>
      <rect x="176" y="102" width="24" height="20" rx="6"/><text x="188" y="117">1</text>
      <rect x="332" y="102" width="24" height="20" rx="6"/><text x="344" y="117">2</text>
      <rect x="412" y="64" width="24" height="20" rx="6"/><text x="424" y="79">5</text>
      <rect x="215" y="176" width="24" height="20" rx="6"/><text x="227" y="191">4</text>
      <rect x="385" y="144" width="24" height="20" rx="6"/><text x="397" y="159">1</text>
    </g>
    <g class="svg-nodes" font-family="Inter, Segoe UI, sans-serif" font-size="15" font-weight="800" text-anchor="middle">
      <circle cx="75" cy="60" r="20"/><text x="75" y="65">A</text>
      <circle cx="215" cy="50" r="20"/><text x="215" y="55">B</text>
      <circle cx="365" cy="50" r="20"/><text x="365" y="55">C</text>
      <circle cx="145" cy="170" r="20"/><text x="145" y="175">D</text>
      <circle cx="310" cy="170" r="20"/><text x="310" y="175">E</text>
      <circle cx="465" cy="120" r="20"/><text x="465" y="125">F</text>
    </g>
  </svg>
  <div class="visual-sub">Edges: (A–B: 4), (A–D: 2), (B–C: 3), (B–D: 1), (C–E: 2), (C–F: 5), (D–E: 4), (E–F: 1)</div>
</div>
`;

const KNAPSACK_DOC_P1_TABLE = `
<table class="q-table">
  <thead><tr><th>Item</th><th>Weight (kg)</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong></td><td>10</td><td>60</td></tr>
    <tr><td><strong>B</strong></td><td>20</td><td>100</td></tr>
    <tr><td><strong>C</strong></td><td>30</td><td>120</td></tr>
    <tr><td><strong>D</strong></td><td>15</td><td>75</td></tr>
  </tbody>
</table>
`;

const KNAPSACK_DOC_P2_TABLE = `
<table class="q-table">
  <thead><tr><th>Item</th><th>Weight (kg)</th><th>Value</th></tr></thead>
  <tbody>
    <tr><td><strong>P</strong></td><td>20</td><td>100</td></tr>
    <tr><td><strong>Q</strong></td><td>10</td><td>80</td></tr>
    <tr><td><strong>R</strong></td><td>30</td><td>120</td></tr>
    <tr><td><strong>S</strong></td><td>40</td><td>160</td></tr>
  </tbody>
</table>
`;

const ACTIVITY_DOC_P1_TABLE = `
<table class="q-table compact-table">
  <thead><tr><th>Activity</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr></thead>
  <tbody>
    <tr><td><strong>Start</strong></td><td>1</td><td>3</td><td>0</td><td>5</td><td>8</td><td>5</td><td>9</td></tr>
    <tr><td><strong>Finish</strong></td><td>2</td><td>4</td><td>6</td><td>7</td><td>9</td><td>9</td><td>11</td></tr>
  </tbody>
</table>
`;

const ACTIVITY_DOC_P2_TABLE = `
<table class="q-table compact-table">
  <thead><tr><th>Activity</th><th>P</th><th>Q</th><th>R</th><th>S</th><th>T</th><th>U</th><th>V</th></tr></thead>
  <tbody>
    <tr><td><strong>Start</strong></td><td>0</td><td>1</td><td>3</td><td>2</td><td>5</td><td>6</td><td>8</td></tr>
    <tr><td><strong>Finish</strong></td><td>1</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr>
  </tbody>
</table>
`;

window.EXAM_QUESTIONS = [
  // =========================================================================
  // CHAPTER 1 — GROWTH RATES, FOUNDATIONS & PRIMALITY (5 Questions · 10 Marks)
  // =========================================================================
  {
    id: 1,
    chapter: 1,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q1 — Section 1 & Lecture 1",
    question: "According to Section 1, which set lists the <strong>four essential properties</strong> of an algorithm, and which operations execute in constant time <code>O(1)</code> under the RAM model?",
    options: [
      "Properties: Correctness, Efficiency, Simplicity, Definiteness; RAM O(1): arithmetic (+,−,*,/), assignment, comparisons, array indexing A[i]",
      "Properties: Compilation, Inheritance, Polymorphism, Recursion; RAM O(1): sorting and file I/O",
      "Properties: Correctness, Randomness, Parallelism, Caching; RAM O(1): nested loops and matrix multiplication",
      "Properties: Speed, Graphics, Portability, Encryption; RAM O(1): searching an unsorted array"
    ],
    answer: 0,
    explanation: "Section 1 defines the four core algorithm properties as <strong>Correctness</strong>, <strong>Efficiency</strong>, <strong>Simplicity</strong>, and <strong>Definiteness</strong>.<br>Under the RAM model, basic arithmetic, variable assignments, comparisons, array indexing (<code>A[i]</code>), and <code>return</code> execute in <strong>O(1)</strong> unit time."
  },
  {
    id: 2,
    chapter: 1,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q2 — Section 1 (Primality Scaling)",
    question: "To verify if <code>N = 10,000,000,019</code> is prime at <code>1 ms</code> per division: <strong>Algorithm A</strong> checks divisors from <code>2</code> to <code>N − 1</code>, while <strong>Algorithm B</strong> checks from <code>2</code> to <code>⌊√N⌋</code>. What are their complexities and approximate times?",
    options: [
      "Alg A: O(log N) ≈ 1.6 minutes; Alg B: O(N) ≈ 115.7 days",
      "Alg A: O(N) ≈ 115.7 days (~10¹⁰ ops); Alg B: O(√N) ≈ 1.6 minutes (~100,000 ops)",
      "Alg A: O(N²) ≈ 10 seconds; Alg B: O(N) ≈ 1 second",
      "Both algorithms finish in under 2 minutes because N is a single integer"
    ],
    answer: 1,
    explanation: "<strong>Algorithm A</strong> runs in <code>O(N)</code>: <code>10¹⁰ ms = 10⁷ s ≈ 2,778 hours ≈ 115.7 days</code>.<br><strong>Algorithm B</strong> runs in <code>O(√N)</code>: <code>√(10¹⁰) = 100,000 ops = 100 seconds ≈ 1.6 minutes</code>."
  },
  {
    id: 3,
    chapter: 1,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Doctor's Assignment Q1(b) — Part A (Ordering Functions)",
    question: "Arrange the following functions from Doctor's Assignment Q1(b) from <strong>best (slowest)</strong> to <strong>worst (fastest)</strong> asymptotic growth: <code>n!, 5ⁿ, n² log n, 2ⁿ, n log n, √n, 10n</code>",
    options: [
      "√n < 10n < n log n < n² log n < 2ⁿ < 5ⁿ < n!",
      "10n < √n < n log n < 2ⁿ < n² log n < 5ⁿ < n!",
      "√n < n log n < 10n < n² log n < 5ⁿ < 2ⁿ < n!",
      "√n < 10n < n log n < n² log n < n! < 2ⁿ < 5ⁿ"
    ],
    answer: 0,
    explanation: "Sublinear <code>√n</code> grows slowest, followed by linear <code>10n</code>, linearithmic <code>n log n</code>, polynomial-log <code>n² log n</code>.<br>Among exponentials, base 2 grows slower than base 5 (<code>2ⁿ < 5ⁿ</code>), and factorial <code>n!</code> grows strictly faster than any fixed-base exponential."
  },
  {
    id: 4,
    chapter: 1,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q2(c, d, g, h) — Part A (Comparing Growth Rates)",
    question: "Compare each pair from Doctor's Assignment Q2 (whether the first function has a <em>Lower</em>, <em>Same</em>, or <em>Higher</em> asymptotic order than the second):<br>(1) <code>3ⁿ</code> vs <code>2ⁿ</code> &nbsp;|&nbsp; (2) <code>n!</code> vs <code>(n − 1)!</code> &nbsp;|&nbsp; (3) <code>log₂(n²)</code> vs <code>log₂ n</code> &nbsp;|&nbsp; (4) <code>2ⁿ</code> vs <code>2^(n+1)</code>",
    options: [
      "(1) Higher; (2) Higher; (3) Same; (4) Same",
      "(1) Same; (2) Same; (3) Higher; (4) Lower",
      "(1) Higher; (2) Same; (3) Higher; (4) Lower",
      "(1) Higher; (2) Higher; (3) Higher; (4) Same"
    ],
    answer: 0,
    explanation: "<strong>(1) 3ⁿ vs 2ⁿ → Higher:</strong> <code>3ⁿ / 2ⁿ = (1.5)ⁿ → ∞</code>.<br><strong>(2) n! vs (n−1)! → Higher:</strong> <code>n! / (n−1)! = n → ∞</code>.<br><strong>(3) log₂(n²) vs log₂ n → Same:</strong> <code>log₂(n²) = 2 log₂ n = Θ(log₂ n)</code> (constant factor 2 drops!).<br><strong>(4) 2ⁿ vs 2^(n+1) → Same:</strong> <code>2^(n+1) = 2 · 2ⁿ = Θ(2ⁿ)</code> (constant factor 2 drops!)."
  },
  {
    id: 5,
    chapter: 1,
    fromDoctorAssignment: false,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q16 — Lecture 1 (Euclid's GCD Trace)",
    question: "Trace Euclid's Algorithm (<code>gcd(a, b) = gcd(b, a mod b)</code>, stopping when <code>b = 0</code>) for <code>a = 252</code> and <code>b = 105</code>. Enter the exact final returned value of <code>gcd(252, 105)</code>.",
    placeholder: "Enter integer value",
    acceptedAnswers: ["21"],
    displayAnswer: "21",
    explanation: "Step 1: <code>252 mod 105 = 42</code> → <code>gcd(105, 42)</code>.<br>Step 2: <code>105 mod 42 = 21</code> → <code>gcd(42, 21)</code>.<br>Step 3: <code>42 mod 21 = 0</code> → <code>gcd(21, 0)</code>.<br>Base condition <code>b = 0</code> reached → returns <strong>21</strong>."
  },

  // =========================================================================
  // CHAPTER 2 — ASYMPTOTIC BOUNDS & NON-RECURSIVE ANALYSIS (6 Questions · 12 Marks)
  // =========================================================================
  {
    id: 6,
    chapter: 2,
    fromDoctorAssignment: true,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Doctor's Assignment Q4(c) — Part B (Proving Asymptotic Bounds)",
    question: "True or False: <code>4n² + n ∈ Θ(n³)</code>.",
    answer: false,
    explanation: "<strong>False.</strong> While <code>4n² + n ∈ O(n³)</code> holds (it is bounded above by <code>n³</code>), it fails the lower bound <code>Ω(n³)</code> because <code>lim[n→∞] (4n² + n) / n³ = 0</code>. The true tight bound is <strong>Θ(n²)</strong>."
  },
  {
    id: 7,
    chapter: 2,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q4(a, d, e) — Part B (Formal Big-O Constants)",
    question: "Using the formal definition <code>f(n) ≤ c · g(n)</code> for all <code>n ≥ n₀</code>, which choice gives valid witness constants <code>(c, n₀)</code> proving BOTH <code>5n + 20 ∈ O(n)</code> AND <code>2n² + 9n + 4 ∈ O(n²)</code>?",
    options: [
      "5n + 20: c = 25, n₀ = 1; 2n² + 9n + 4: c = 15, n₀ = 1",
      "5n + 20: c = 4, n₀ = 1; 2n² + 9n + 4: c = 2, n₀ = 1",
      "5n + 20: c = 5, n₀ = 1; 2n² + 9n + 4: c = 9, n₀ = 1",
      "Neither statement can be bounded for n₀ = 1"
    ],
    answer: 0,
    explanation: "For all <code>n ≥ 1</code>: <code>5n + 20 ≤ 5n + 20n = 25n</code> (valid with <strong>c = 25, n₀ = 1</strong>).<br>For all <code>n ≥ 1</code>: <code>2n² + 9n + 4 ≤ 2n² + 9n² + 4n² = 15n²</code> (valid with <strong>c = 15, n₀ = 1</strong>)."
  },
  {
    id: 8,
    chapter: 2,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q5 — Section 2 (Count_Evens Frequency Count)",
    question: "For <code>Count_Evens(A, n)</code> below in the <strong>worst case</strong> (all elements even), how many times does Line 2 (<code>for</code> header) execute, and what is the exact step function <code>f(n)</code> and Big-O?",
    code: `1. Count = 0
2. for i = 0 to n - 1 do
3.     if A[i] % 2 == 0 then
4.         Count = Count + 1
5. return Count`,
    options: [
      "Line 2: n times; f(n) = 2n + 1; Complexity: O(n)",
      "Line 2: n + 1 times; f(n) = 4n + 3 (or 3n + 3); Complexity: O(n)",
      "Line 2: n − 1 times; f(n) = n² + 2; Complexity: O(n²)",
      "Line 2: 1 time; f(n) = n + 3; Complexity: O(1)"
    ],
    answer: 1,
    explanation: "Line 1 = <code>1</code>; Line 2 = <code>n + 1</code> (n true passes + 1 false exit check); Line 3 = <code>n</code>; Line 4 = <code>2n</code> (or <code>n</code>); Line 5 = <code>1</code>.<br>Total <code>f(n) = 4n + 3</code> → <strong>O(n)</strong>."
  },
  {
    id: 9,
    chapter: 2,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q6 — Section 2 (Is_Sorted Boundary & Worst Case)",
    question: "In <code>Is_Sorted(A, n)</code> below, why does the loop stop at <code>n - 2</code> instead of <code>n - 1</code>, and what is its exact worst-case step function when the array is already sorted?",
    code: `1. for i = 0 to n - 2 do
2.     if A[i] > A[i + 1] then
3.         return false
4. return true`,
    options: [
      "Prevents A[i + 1] from reading A[n] (Index Out of Bounds); Worst case: Line 1 = n, Line 2 = n−1, Line 3 = 0, Line 4 = 1 ⇒ f(n) = 2n, O(n)",
      "Skips the last element to achieve O(log n); Worst case: f(n) = log n",
      "Ensures return false runs n − 1 times; Worst case: f(n) = 3n − 1, O(n)",
      "Prevents integer overflow on i; Worst case: f(n) = n², O(n²)"
    ],
    answer: 0,
    explanation: "Because Line 2 reads <code>A[i + 1]</code>, stopping at <code>i = n − 2</code> keeps <code>i + 1 ≤ n − 1</code> and avoids an <strong>Index Out of Bounds</strong> error.<br>When already sorted: Line 1 = <code>n</code>, Line 2 = <code>n − 1</code>, Line 3 = <code>0</code>, Line 4 = <code>1</code> → <code>f(n) = 2n</code> (<strong>O(n)</strong>)."
  },
  {
    id: 10,
    chapter: 2,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q7 & Q8 — Section 2 (Reverse_Array & Find_Common_Elements)",
    question: "For Section 2's <code>Reverse_Array(A, n)</code> (two pointers <code>i=0, j=n−1</code> moving inward) and <code>Find_Common_Elements(A, B, n, m)</code> (nested loops over <code>n</code> and <code>m</code>), what are their iteration counts and complexities?",
    options: [
      "Reverse_Array: ⌊n/2⌋ iterations ⇒ O(n); Find_Common_Elements: f(n,m) = 3nm + 2n + 1 ⇒ O(nm)",
      "Reverse_Array: n iterations ⇒ O(n²); Find_Common_Elements: O(n + m)",
      "Reverse_Array: log₂ n iterations ⇒ O(log n); Find_Common_Elements: O(nm log m)",
      "Reverse_Array: n − 1 iterations ⇒ O(1); Find_Common_Elements: O(n³)"
    ],
    answer: 0,
    explanation: "<code>Reverse_Array</code> meets in the middle after exactly <strong>⌊n / 2⌋ iterations</strong> → <strong>O(n)</strong>.<br><code>Find_Common_Elements</code> runs Line 1 (<code>n+1</code>), Line 2 (<code>nm+n</code>), Line 3 (<code>nm</code>), Line 4 worst case (<code>nm</code>) → <code>f(n,m) = 3nm + 2n + 1</code> → <strong>O(nm)</strong>."
  },
  {
    id: 11,
    chapter: 2,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Doctor's Assignment Q7(d) & Q8(d) — Part D (Loop Complexity Trap)",
    question: "Determine the tight asymptotic time complexity of BOTH code segments from Doctor's Assignment Part D:",
    code: `// Segment (1) — Q7(d)              // Segment (2) — Q8(d)
i ← n                               for i ← 1 to n do
while i > 1 do                          for j ← 1 to i do
    i ← floor(i / 3)                        for k ← 1 to 5 do
end while                                       x ← x + 1`,
    options: [
      "Segment (1): Θ(n / 3); Segment (2): Θ(n³)",
      "Segment (1): Θ(log n) (specifically ⌊log₃ n⌋); Segment (2): Θ(n²) (inner loop is constant 5!)",
      "Segment (1): Θ(log n); Segment (2): Θ(n³)",
      "Segment (1): Θ(1); Segment (2): Θ(n log n)"
    ],
    answer: 1,
    explanation: "<strong>Segment (1):</strong> Dividing <code>i</code> by 3 each iteration terminates in <code>⌊log₃ n⌋</code> steps → <strong>Θ(log n)</strong>.<br><strong>Segment (2):</strong> Watch the trap! The innermost loop <code>k = 1 to 5</code> runs a <em>constant</em> 5 times (not <code>j</code> times): <code>∑[i=1..n] ∑[j=1..i] 5 = 5 · n(n+1)/2 = Θ(n²)</code>!"
  },

  // =========================================================================
  // CHAPTER 3 — SUMMATIONS, NESTED LOOPS & RECURRENCES (6 Questions · 12 Marks)
  // =========================================================================
  {
    id: 12,
    chapter: 3,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Easy",
    source: "Doctor's Assignment Q5(a) — Part C (Basic Summations)",
    question: "Evaluate the arithmetic summation from Doctor's Assignment Q5(a):<br><code>1 + 2 + 3 + ⋯ + 80</code><br>Enter the exact integer sum.",
    placeholder: "Enter exact integer",
    acceptedAnswers: ["3240", "3,240"],
    displayAnswer: "3240",
    explanation: "Using the arithmetic sum formula <code>∑[i=1..n] i = n(n + 1) / 2</code> with <code>n = 80</code>:<br><code>80 × 81 / 2 = 40 × 81 = 3240</code>."
  },
  {
    id: 13,
    chapter: 3,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q5(b) — Part C (Odd-Number Summation)",
    question: "Evaluate the odd-integer summation from Doctor's Assignment Q5(b):<br><code>1 + 3 + 5 + ⋯ + 99</code><br>Enter the exact integer sum.",
    placeholder: "Enter exact integer",
    acceptedAnswers: ["2500", "2,500"],
    displayAnswer: "2500",
    explanation: "There are <code>k = (99 + 1) / 2 = 50</code> odd terms from <code>1</code> to <code>99</code>.<br>The sum of the first <code>k</code> positive odd integers is <code>k² = 50² = 2500</code> (equivalently, <code>50 × (1 + 99) / 2 = 2500</code>)."
  },
  {
    id: 14,
    chapter: 3,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q6(c–d) & Student Task Q10 (Nested Summations)",
    question: "Evaluate the tight asymptotic bounds of BOTH nested summations from Doctor's Assignment Q6(c–d) (which mirror Task Q10's <code>PrintMatrixTraingle</code> and <code>squareal</code>):",
    code: `(c)  ∑[i = 0 to n−1]  ∑[j = 0 to i]  1
(d)  ∑[i = 0 to n−1]  ∑[j = 0 to i]  j`,
    options: [
      "(c) n(n + 1) / 2 ⇒ Θ(n²); (d) n(n − 1)(n + 1) / 6 ⇒ Θ(n³)",
      "(c) n ⇒ Θ(n); (d) n(n + 1) / 2 ⇒ Θ(n²)",
      "(c) n² ⇒ Θ(n²); (d) n² log n ⇒ Θ(n² log n)",
      "(c) Θ(n³); (d) Θ(n⁴)"
    ],
    answer: 0,
    explanation: "<strong>(c):</strong> Inner sum has <code>i + 1</code> terms → <code>∑[i=0..n-1] (i + 1) = 1 + 2 + ... + n = n(n+1)/2 = Θ(n²)</code>.<br><strong>(d):</strong> Inner sum is <code>i(i+1)/2</code> → <code>(1/2)∑[i=0..n-1] (i² + i) = n(n−1)(n+1)/6 = Θ(n³)</code>."
  },
  {
    id: 15,
    chapter: 3,
    fromDoctorAssignment: false,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Student Task Q12 & Q13 — Section 3 (Geometric Recursion Trees)",
    question: "Compare the two Geometric Recursion Trees from Student Task Q12 & Q13: <code>T₁(n) = 2T₁(n/2) + 10</code> and <code>T₂(n) = 3T₂(n/3) + n²</code>. What are their common ratios <code>r</code> and tight bounds?",
    options: [
      "T₁: r = 1 ⇒ Θ(log n); T₂: r = 1 ⇒ Θ(n² log n)",
      "T₁: r = 2 > 1 (increasing, leaf-dominated) ⇒ Θ(n); T₂: r = 1/3 < 1 (decreasing, root-dominated ≤ 3/2 n²) ⇒ Θ(n²)",
      "T₁: r = 2 ⇒ Θ(n log n); T₂: r = 3 ⇒ Θ(n³)",
      "T₁: r = 1/2 ⇒ Θ(1); T₂: r = 1/9 ⇒ Θ(n)"
    ],
    answer: 1,
    explanation: "For <code>T₁</code>: levels are <code>10, 20, 40...</code> (<code>r = 2 > 1</code>) → <code>10(n − 1) = Θ(n)</code>.<br>For <code>T₂</code>: levels are <code>n², (1/3)n², (1/9)n²...</code> (<code>r = 1/3 < 1</code>) → bounded by <code>n² / (1 − 1/3) = (3/2)n² = Θ(n²)</code>."
  },
  {
    id: 16,
    chapter: 3,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q9(d) & Q10(c–d) — Part E (Master Theorem)",
    question: "Apply the <strong>Master Theorem</strong> to Doctor's Assignment Q10(c) and Q10(d):<br>(c) <code>T(n) = 4T(n/2) + n</code> &nbsp;|&nbsp; (d) <code>T(n) = 2T(n/4) + n</code>",
    options: [
      "(c) Case 1 ⇒ Θ(n²); (d) Case 3 (since n^(log₄ 2) = √n < n) ⇒ Θ(n)",
      "(c) Case 2 ⇒ Θ(n log n); (d) Case 1 ⇒ Θ(√n)",
      "(c) Case 3 ⇒ Θ(n); (d) Case 2 ⇒ Θ(n log n)",
      "(c) Case 1 ⇒ Θ(n²); (d) Case 2 ⇒ Θ(√n log n)"
    ],
    answer: 0,
    explanation: "<strong>(c) 4T(n/2) + n:</strong> <code>n^(log₂ 4) = n²</code> polynomially dominates <code>f(n) = n</code> → <strong>Case 1: Θ(n²)</strong>.<br><strong>(d) 2T(n/4) + n:</strong> <code>n^(log₄ 2) = n^(1/2) = √n</code>. Here <code>f(n) = n</code> polynomially dominates <code>√n</code> and regularity holds (<code>2(n/4) = n/2 ≤ c·n</code>) → <strong>Case 3: Θ(n)</strong>."
  },
  {
    id: 17,
    chapter: 3,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q9(a, c) & Q10(a) + Task Q14–Q15 (Subtractive Recurrences)",
    question: "Solve the three subtractive recurrences from Doctor's Assignment Part E & Student Task Part 4:<br>(1) <code>T(n) = T(n − 1) + 3</code> &nbsp;|&nbsp; (2) <code>F(n) = F(n − 1) + n</code> &nbsp;|&nbsp; (3) Fibonacci <code>T(n) = T(n − 1) + T(n − 2) + 1</code>",
    options: [
      "(1) Θ(n); (2) Θ(n²); (3) O(2ⁿ)",
      "(1) Θ(1); (2) Θ(n); (3) Θ(n²)",
      "(1) Θ(log n); (2) Θ(n log n); (3) O(2ⁿ)",
      "(1) Θ(n); (2) Θ(n log n); (3) Θ(n³)"
    ],
    answer: 0,
    explanation: "<strong>(1) T(n−1) + 3:</strong> adds 3 exactly <code>n</code> times → <code>3n + c = Θ(n)</code>.<br><strong>(2) F(n−1) + n:</strong> arithmetic series <code>1 + 2 + ... + n = n(n+1)/2 = Θ(n²)</code>.<br><strong>(3) Naive Fibonacci:</strong> tree height <code>n</code>, <code>∑[0..n] 2ⁱ = 2^(n+1) − 1 = O(2ⁿ)</code>."
  },

  // =========================================================================
  // CHAPTER 4 — SORTING, SEARCHING & PARTITIONING TRACES (5 Questions · 10 Marks)
  // =========================================================================
  {
    id: 18,
    chapter: 4,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q11(1) — Part F (Merge Sort)",
    question: "Apply <strong>Merge Sort</strong> to Doctor's Assignment Q11(1) array <code>A = [38, 12, 27, 5, 49, 16, 31, 8]</code>. Which two sorted subarrays are combined during the <strong>final merge step</strong>?",
    options: [
      "[5, 12, 27, 38]  and  [8, 16, 31, 49]",
      "[5, 8, 12, 16]  and  [27, 31, 38, 49]",
      "[12, 38, 5, 27]  and  [16, 49, 8, 31]",
      "[5, 12, 38]  and  [8, 16, 27, 31, 49]"
    ],
    answer: 0,
    explanation: "The 8-element array splits evenly into Left <code>[38, 12, 27, 5]</code> (which recursively sorts to <strong>[5, 12, 27, 38]</strong>) and Right <code>[49, 16, 31, 8]</code> (which sorts to <strong>[8, 16, 31, 49]</strong>).<br>The final merge combines them into <code>[5, 8, 12, 16, 27, 31, 38, 49]</code>."
  },
  {
    id: 19,
    chapter: 4,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q12(1) — Part F (Binary Search Trace)",
    question: "Apply <strong>Binary Search</strong> (0-based indices, <code>mid = ⌊(low + high) / 2⌋</code>) to find <code>46</code> in Doctor's Assignment Q12(1) array below. What is the exact sequence of <code>mid</code> indices inspected until <code>46</code> is found?",
    htmlExtra: `<table class="q-table compact-table">
      <thead><tr><th>Idx</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
      <tbody><tr><td><strong>A[i]</strong></td><td>5</td><td>12</td><td>18</td><td>24</td><td>31</td><td>38</td><td>46</td><td>53</td><td>67</td><td>72</td><td>89</td></tr></tbody>
    </table>`,
    options: [
      "mid = 5 (38) → mid = 8 (67) → mid = 6 (46, Found in 3 steps)",
      "mid = 5 (38) → mid = 7 (53) → mid = 6 (46, Found in 3 steps)",
      "mid = 6 (46, Found immediately in 1 step)",
      "mid = 5 (38) → mid = 8 (67) → mid = 7 (53) → mid = 6 (46, 4 steps)"
    ],
    answer: 0,
    explanation: "<strong>Step 1:</strong> <code>low=0, high=10 → mid=5</code>, <code>A[5]=38 < 46</code> → set <code>low = 6</code>.<br><strong>Step 2:</strong> <code>low=6, high=10 → mid=8</code>, <code>A[8]=67 > 46</code> → set <code>high = 7</code>.<br><strong>Step 3:</strong> <code>low=6, high=7 → mid=6</code>, <code>A[6]=46 == 46</code> → <strong>Found at index 6!</strong>"
  },
  {
    id: 20,
    chapter: 4,
    fromDoctorAssignment: false,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q17 — Lecture 4 (Binary Search Negative Return)",
    question: "Trace Binary Search for the missing key <code>K = 54</code> in the sorted 13-element array below. Using the lecture formula <code>Return Value = -(insertion_point) - 1</code>, enter the exact negative integer returned.",
    htmlExtra: `<table class="q-table compact-table">
      <thead><tr><th>Idx</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead>
      <tbody><tr><td><strong>A[i]</strong></td><td>2</td><td>4</td><td>7</td><td>10</td><td>11</td><td>45</td><td>50</td><td>59</td><td>60</td><td>66</td><td>69</td><td>70</td><td>79</td></tr></tbody>
    </table>`,
    placeholder: "Enter exact integer",
    acceptedAnswers: ["-8"],
    displayAnswer: "-8",
    explanation: "Step 1: mid=6 (50 < 54 → low=7). Step 2: mid=9 (66 > 54 → high=8). Step 3: mid=7 (59 > 54 → high=6).<br>Loop stops (<code>low=7 > high=6</code>); insertion point = <strong>7</strong>.<br>Return Value = <code>-(7) - 1 = -8</code>."
  },
  {
    id: 21,
    chapter: 4,
    fromDoctorAssignment: false,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q18 — Lecture 5 (Selection Sort Comparison Invariance)",
    question: "For Selection Sort on <code>A = [9, 5, 4, 8, 1, 2]</code> (<code>n = 6</code>), enter the exact total number of key comparisons performed across all passes (note: invariant even if the array is already sorted!).",
    placeholder: "Enter integer",
    acceptedAnswers: ["15"],
    displayAnswer: "15 comparisons",
    explanation: "Selection Sort performs <code>n(n − 1) / 2 = 6 × 5 / 2 = 15</code> comparisons (<code>5 + 4 + 3 + 2 + 1</code>), regardless of whether the array is unsorted or already sorted."
  },
  {
    id: 22,
    chapter: 4,
    fromDoctorAssignment: false,
    type: "input",
    marks: 2,
    difficulty: "Hard",
    source: "Student Task Q19 — Lecture 5 (Quicksort Lomuto Partitioning)",
    question: "Trace Lomuto <code>PARTITION(A, 0, 7)</code> on <code>A = [2, 8, 7, 1, 3, 5, 6, 4]</code> with pivot <code>x = A[7] = 4</code> and initial <code>i = -1</code>. Enter the exact final returned 0-based pivot index <code>q</code>.",
    placeholder: "Enter 0-based index",
    acceptedAnswers: ["3"],
    displayAnswer: "q = 3 (Array: [2, 1, 3, 4, 7, 5, 6, 8])",
    explanation: "Elements ≤ 4 are <code>2</code> (i=0), <code>1</code> (i=1, swap A[1],A[3]), and <code>3</code> (i=2, swap A[2],A[4]).<br>Final swap exchanges <code>A[3]</code> (8) with pivot <code>A[7]</code> (4) → <code>[2, 1, 3, 4, 7, 5, 6, 8]</code>.<br>Returned pivot index <strong>q = 3</strong>."
  },

  // =========================================================================
  // CHAPTER 5 — GREEDY ALGORITHMS: DOCTOR'S ASSIGNMENT PART G + CH 5 (8 Qs · 16 Marks)
  // =========================================================================
  {
    id: 23,
    chapter: 5,
    fromDoctorAssignment: false,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 5 Sec 5.1 & Quick Check (pp. 41, 47)",
    question: "True or False: Every greedy algorithm is guaranteed to produce a globally optimal solution.",
    answer: false,
    explanation: "<strong>False.</strong> A greedy rule is not automatically optimal (for example, sorting by value/weight ratio fails on 0/1 Knapsack).<br>Correctness requires proving the Greedy-Choice Property (typically via an Exchange Argument)."
  },
  {
    id: 24,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q13 (Part 1) — Part G (Fractional Knapsack 50 kg)",
    question: "Apply the <strong>Fractional Knapsack</strong> greedy algorithm to Doctor's Assignment Q13 (Part 1) with maximum capacity <strong>50 kg</strong> on the items below. Enter the exact maximum total value obtained.",
    htmlExtra: KNAPSACK_DOC_P1_TABLE,
    placeholder: "Enter max total value",
    acceptedAnswers: ["255"],
    displayAnswer: "255",
    explanation: "<strong>Ratios (Value/Weight):</strong> A = <code>60/10 = 6</code>, B = <code>100/20 = 5</code>, D = <code>75/15 = 5</code>, C = <code>120/30 = 4</code>.<br><strong>Selection (Cap 50 kg):</strong> Take 100% of A (10 kg, val 60; rem 40), 100% of B (20 kg, val 100; rem 20), 100% of D (15 kg, val 75; rem 5), and <code>5/30 = 1/6</code> of C (5 kg, val <code>120/6 = 20</code>).<br><strong>Maximum Total Value:</strong> <code>60 + 100 + 75 + 20 = 255</code>."
  },
  {
    id: 25,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q13 (Part 2) — Part G (Fractional Knapsack 60 kg)",
    question: "Apply the <strong>Fractional Knapsack</strong> greedy algorithm to Doctor's Assignment Q13 (Part 2) with maximum capacity <strong>60 kg</strong> on the items below. Enter the exact maximum total value obtained.",
    htmlExtra: KNAPSACK_DOC_P2_TABLE,
    placeholder: "Enter max total value",
    acceptedAnswers: ["300"],
    displayAnswer: "300",
    explanation: "<strong>Ratios (Value/Weight):</strong> Q = <code>80/10 = 8</code>, P = <code>100/20 = 5</code>, R = <code>120/30 = 4</code>, S = <code>160/40 = 4</code>.<br><strong>Selection (Cap 60 kg):</strong> Take 100% of Q (10 kg, val 80; rem 50), 100% of P (20 kg, val 100; rem 30), and 100% of R (30 kg, val 120; rem 0) — or 3/4 of S (same ratio 4, val 120).<br><strong>Maximum Total Value:</strong> <code>80 + 100 + 120 = 300</code>."
  },
  {
    id: 26,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q14 (Part 1) — Part G (Prim's MST from A)",
    question: "Apply <strong>Prim's Algorithm</strong> starting from vertex <code>A</code> on Doctor's Assignment Graph 1 below. What is the exact chronological sequence of the 5 MST edges selected and the total MST weight?",
    htmlExtra: DOCTOR_Q14_GRAPH1_SVG,
    options: [
      "Edges: A–C (2), C–B (1), B–D (5), D–E (2), E–F (3); Total Weight: 13",
      "Edges: A–B (4), B–C (1), B–D (5), D–E (2), E–F (3); Total Weight: 15",
      "Edges: A–C (2), C–B (1), B–D (5), D–F (6), E–F (3); Total Weight: 17",
      "Edges: A–C (2), C–D (8), D–E (2), E–F (3), B–C (1); Total Weight: 16"
    ],
    answer: 0,
    explanation: "Start at <code>{A}</code>:<br>1. Cheapest edge from <code>{A}</code>: <strong>A–C (2)</strong> → <code>{A, C}</code>.<br>2. Cheapest crossing edge: <strong>C–B (1)</strong> → <code>{A, C, B}</code>.<br>3. Cheapest crossing edge: <strong>B–D (5)</strong> → <code>{A, C, B, D}</code>.<br>4. Cheapest crossing edge: <strong>D–E (2)</strong> → <code>{A, C, B, D, E}</code>.<br>5. Cheapest crossing edge: <strong>E–F (3)</strong> → all 6 vertices included!<br><strong>Total MST Weight:</strong> <code>2 + 1 + 5 + 2 + 3 = 13</code>."
  },
  {
    id: 27,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q14 (Part 2) — Part G (Prim's MST from C)",
    question: "Apply <strong>Prim's Algorithm</strong> starting from vertex <code>C</code> on Doctor's Assignment Graph 2 below. Enter the exact total cost (weight) of the resulting Minimum Spanning Tree.",
    htmlExtra: DOCTOR_Q14_GRAPH2_SVG,
    placeholder: "Enter total MST weight",
    acceptedAnswers: ["13"],
    displayAnswer: "13 (Edges: C–D:1, C–B:2, B–A:3, C–E:7)",
    explanation: "Start at <code>{C}</code>:<br>1. Cheapest edge: <strong>C–D (1)</strong> → <code>{C, D}</code>.<br>2. Cheapest crossing edge: <strong>C–B (2)</strong> → <code>{C, D, B}</code>.<br>3. Cheapest crossing edge: <strong>B–A (3)</strong> → <code>{C, D, B, A}</code>.<br>4. Cheapest crossing edge to E: <strong>C–E (7)</strong> (beats D–E: 8) → all 5 vertices included!<br><strong>Total Cost:</strong> <code>1 + 2 + 3 + 7 = 13</code>."
  },
  {
    id: 28,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Doctor's Assignment Q15 (Part 1) — Part G (Activity Selection)",
    question: "Apply the <strong>Activity Selection</strong> greedy algorithm (sort by earliest finishing time) to Doctor's Assignment Q15 (Part 1) below. Which maximum set of mutually compatible activities is selected?",
    htmlExtra: ACTIVITY_DOC_P1_TABLE,
    options: [
      "Selected: A(1,2), B(3,4), D(5,7), E(8,9), G(9,11); Total Count: 5 activities",
      "Selected: C(0,6), E(8,9), G(9,11); Total Count: 3 activities",
      "Selected: A(1,2), B(3,4), F(5,9), G(9,11); Total Count: 4 activities",
      "Selected: A(1,2), B(3,4), C(0,6), D(5,7), G(9,11); Total Count: 5 activities"
    ],
    answer: 0,
    explanation: "Sorted by finish time: A(1,2), B(3,4), C(0,6), D(5,7), E(8,9), F(5,9), G(9,11).<br>Pick <strong>A(1,2)</strong>; B starts 3 ≥ 2 → pick <strong>B(3,4)</strong>; C starts 0 < 4 (skip); D starts 5 ≥ 4 → pick <strong>D(5,7)</strong>; E starts 8 ≥ 7 → pick <strong>E(8,9)</strong>; F starts 5 < 9 (skip); G starts 9 ≥ 9 → pick <strong>G(9,11)</strong>.<br>Maximum compatible set = <strong>5 activities</strong>."
  },
  {
    id: 29,
    chapter: 5,
    fromDoctorAssignment: true,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Doctor's Assignment Q15 (Part 2) — Part G (Activity Selection Count)",
    question: "Apply the greedy <strong>Activity Selection</strong> algorithm to Doctor's Assignment Q15 (Part 2) below. Enter the exact maximum number of mutually compatible activities that can be performed without overlapping.",
    htmlExtra: ACTIVITY_DOC_P2_TABLE,
    placeholder: "Enter activity count",
    acceptedAnswers: ["4"],
    displayAnswer: "4 activities: P(0,1), Q(1,4), T(5,7), V(8,9)",
    explanation: "Already sorted by finish time: P(0,1), Q(1,4), R(3,5), S(2,6), T(5,7), U(6,8), V(8,9).<br>1. Pick <strong>P(0,1)</strong> (last finish = 1).<br>2. Q starts 1 ≥ 1 → pick <strong>Q(1,4)</strong> (last finish = 4).<br>3. Skip R(3 < 4) and S(2 < 4).<br>4. T starts 5 ≥ 4 → pick <strong>T(5,7)</strong> (last finish = 7).<br>5. Skip U(6 < 7); V starts 8 ≥ 7 → pick <strong>V(8,9)</strong>.<br>Total = <strong>4 compatible activities</strong>."
  },
  {
    id: 30,
    chapter: 5,
    fromDoctorAssignment: false,
    type: "input",
    marks: 2,
    difficulty: "Hard",
    source: "Textbook Ch 5 Sec 5.7 & Figure 5.1 (Dijkstra's Algorithm)",
    question: "Run <strong>Dijkstra's Algorithm</strong> (requires nonnegative edge weights & relaxation <code>d(v) > d(u) + w(u,v)</code>) on Textbook Figure 5.1 below from source vertex <code>A</code> (<code>d(A) = 0</code>). Enter the exact shortest-path distance <code>d(F)</code> from <code>A</code> to <code>F</code>.",
    htmlExtra: FIGURE_5_1_SVG,
    placeholder: "Enter shortest distance d(F)",
    acceptedAnswers: ["7"],
    displayAnswer: "7 (Path: A → D → E → F)",
    explanation: "1. Settle <code>A (0)</code>: <code>d(B)=4, d(D)=2</code>.<br>2. Settle <code>D (2)</code>: relax <code>d(B)=min(4, 2+1)=3</code>, <code>d(E)=2+4=6</code>.<br>3. Settle <code>B (3)</code>: <code>d(C)=3+3=6</code>.<br>4. Settle <code>C (6)</code>: <code>d(F)=6+5=11</code>.<br>5. Settle <code>E (6)</code>: relax <code>d(F)=min(11, 6+1)=7</code>.<br>Shortest path: <code>A → D → E → F</code> with cost <strong>2 + 4 + 1 = 7</strong>."
  }
];
