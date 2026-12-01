/**
 * ============================================================================
 *  CURATED 5-CHAPTER ALGORITHMS EXAM BANK (30 QUESTIONS / 60 MARKS)
 *  Course: Design and Analysis of Algorithms — Al-Azhar University (FCAI)
 *  Supervised by: Eng. Mohamed Shosha
 *  Sources:
 *    - Chapters 1–4: Official Student Practical Tasks (Sections 1–3 & Lectures 1–5)
 *    - Chapter 5: Textbook Chapter 5 — Greedy Algorithms (pp. 41–54)
 * ============================================================================
 */

window.EXAM_CHAPTERS = [
  {
    id: 1,
    code: "Ch 1",
    title: "Foundations, RAM Model & Primality Scaling",
    shortTitle: "Ch 1: Foundations & Scaling",
    pages: "Student Task Part 1 & Q16 · Sec 1, Lec 1–2",
    studyTip: "Review the 4 algorithm properties, RAM O(1) operations, Primality O(N) vs O(√N) scaling, polynomial dominance (6n²+100n+3000), and Euclid's GCD.",
    color: "#3b82f6"
  },
  {
    id: 2,
    code: "Ch 2",
    title: "Line-by-Line Frequency Counting",
    shortTitle: "Ch 2: Frequency Counting",
    pages: "Student Task Part 2 (Q5–Q8) · Sec 2",
    studyTip: "Practice exact line-by-line counts and step functions f(n) for Count_Evens, Is_Sorted (n−2 bound), Reverse_Array (⌊n/2⌋), and Find_Common_Elements O(nm).",
    color: "#8b5cf6"
  },
  {
    id: 3,
    code: "Ch 3",
    title: "Summations, Dependent Loops & Recurrence Trees",
    shortTitle: "Ch 3: Summations & Trees",
    pages: "Student Task Parts 3–4 (Q9–Q15) · Sec 3",
    studyTip: "Revise closed-form summations, PrintMatrixTraingle vs squareal, doubling loop Θ(log n), geometric recursion trees (r>1 vs r<1), Fibonacci O(2ⁿ), and T(n−1)+n.",
    color: "#06b6d4"
  },
  {
    id: 4,
    code: "Ch 4",
    title: "Core Lecture Algorithms & Detailed Traces",
    shortTitle: "Ch 4: Traces & Partitioning",
    pages: "Student Task Part 5 (Q17–Q19) · Lec 4–5",
    studyTip: "Re-trace Binary Search negative return -(insertion_point)−1, Selection Sort passes & comparison invariance (15), and Lomuto Partitioning (q = 3).",
    color: "#f59e0b"
  },
  {
    id: 5,
    code: "Ch 5",
    title: "Greedy Algorithms (MST, Knapsack, Dijkstra)",
    shortTitle: "Ch 5: Greedy Algorithms",
    pages: "Textbook Ch 5 (pp. 41–54) · Lec 7–8",
    studyTip: "Master Exchange Arguments, Activity Selection, Fractional Knapsack ratios, Prim/Kruskal MST with Union-Find, and Dijkstra relaxation.",
    color: "#10b981"
  }
];

// Theme-aware SVG for Textbook Figure 5.1 (Weighted Undirected Graph: A, B, C, D, E, F)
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

const KNAPSACK_TABLE_HTML = `
<table class="q-table">
  <thead><tr><th>Item</th><th>Weight</th><th>Value</th><th>Ratio (Value / Weight)</th></tr></thead>
  <tbody>
    <tr><td><strong>Item 1 (A)</strong></td><td>4</td><td>40</td><td>10</td></tr>
    <tr><td><strong>Item 2 (B)</strong></td><td>7</td><td>42</td><td>6</td></tr>
    <tr><td><strong>Item 3 (C)</strong></td><td>5</td><td>25</td><td>5</td></tr>
    <tr><td><strong>Item 4 (D)</strong></td><td>3</td><td>12</td><td>4</td></tr>
  </tbody>
</table>
`;

window.EXAM_QUESTIONS = [
  // =========================================================================
  // CHAPTER 1 — FOUNDATIONS, RAM MODEL & PRIMALITY SCALING (Task Part 1 & Q16)
  // =========================================================================
  {
    id: 1,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q1 — Section 1 & Lecture 1",
    question: "According to Section 1, which set lists the <strong>four essential properties</strong> of an algorithm, and which operations execute in constant time <code>O(1)</code> under the RAM model?",
    options: [
      "Correctness, Efficiency, Simplicity, Definiteness; RAM O(1): arithmetic (+,−,*,/), assignment, comparisons, array indexing A[i]",
      "Compilation, Inheritance, Polymorphism, Recursion; RAM O(1): sorting and file I/O",
      "Correctness, Randomness, Parallelism, Caching; RAM O(1): nested loops and matrix multiplication",
      "Speed, Graphics, Portability, Encryption; RAM O(1): searching an unsorted array"
    ],
    answer: 0,
    explanation: "Section 1 defines the four core algorithm properties as <strong>Correctness</strong>, <strong>Efficiency</strong>, <strong>Simplicity</strong>, and <strong>Definiteness</strong>. Under the RAM model, basic arithmetic, variable assignments, comparisons, array indexing (<code>A[i]</code>), and <code>return</code> execute in <strong>O(1)</strong> unit time."
  },
  {
    id: 2,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q2 — Section 1 (Primality Scaling)",
    question: "To test if <code>N = 10,000,000,019</code> is prime at <code>1 ms</code> per division: <strong>Algorithm A</strong> checks divisors from <code>2</code> to <code>N − 1</code>, while <strong>Algorithm B</strong> checks from <code>2</code> to <code>⌊√N⌋</code>. What are their complexities and approximate execution times?",
    options: [
      "Alg A: O(log N) ≈ 1.6 minutes; Alg B: O(N) ≈ 115.7 days",
      "Alg A: O(N) ≈ 115.7 days (~10¹⁰ ops); Alg B: O(√N) ≈ 1.6 minutes (~100,000 ops)",
      "Alg A: O(N²) ≈ 10 seconds; Alg B: O(N) ≈ 1 second",
      "Both algorithms finish in under 2 minutes because N is a single integer"
    ],
    answer: 1,
    explanation: "<strong>Algorithm A</strong> runs in <code>O(N)</code>: <code>10¹⁰ ms = 10⁷ s ≈ 2,778 hours ≈ 115.7 days</code>.<br><strong>Algorithm B</strong> runs in <code>O(√N)</code>: <code>√(10¹⁰) = 100,000 ops = 100 seconds ≈ 1.6 minutes</code>. Algorithmic efficiency turns a 4-month wait into under 2 minutes!"
  },
  {
    id: 3,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q3 — Section 1 & Lecture 2 (Polynomial Dominance)",
    question: "For the step function <code>f(n) = 6n² + 100n + 3000</code>, what is the approximate percentage share of the leading term <code>6n²</code> at <code>n = 10</code> versus <code>n = 1,000</code>, and what is its tight bound?",
    options: [
      "At n = 10: 98.3%; At n = 1,000: 13.0%; Bound Θ(n)",
      "At n = 10: 13.0% (600 / 4,600); At n = 1,000: 98.3% (6,000,000 / 6,103,000); Bound Θ(n²)",
      "At n = 10: 50.0%; At n = 1,000: 50.0%; Bound Θ(n²)",
      "At n = 10: 6.0%; At n = 1,000: 60.0%; Bound Θ(n³)"
    ],
    answer: 1,
    explanation: "At <code>n = 10</code>: <code>6(100) = 600</code> out of <code>600 + 1,000 + 3,000 = 4,600</code> → <strong>13.0%</strong>.<br>At <code>n = 1,000</code>: <code>6,000,000</code> out of <code>6,103,000</code> → <strong>98.3%</strong>. As <code>n → ∞</code>, the highest-order term dominates completely, so lower-order terms and constants are dropped → <strong>Θ(n²)</strong>."
  },
  {
    id: 4,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q4 — Section 1 (Complexity Classes Hierarchy)",
    question: "Which sequence correctly arranges the eight complexity classes from Task Q4 in <strong>strictly increasing</strong> order of asymptotic growth?",
    options: [
      "O(1) < O(n) < O(log n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)",
      "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)",
      "O(1) < O(log n) < O(n) < O(n²) < O(n log n) < O(n³) < O(n!) < O(2ⁿ)",
      "O(log n) < O(1) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n³) < O(n!)"
    ],
    answer: 1,
    explanation: "The strict growth hierarchy from slowest to fastest is: <code>O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)</code>."
  },
  {
    id: 5,
    chapter: 1,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q16 — Lecture 1 (Euclid's GCD Trace)",
    question: "Trace Euclid's Algorithm (<code>gcd(a, b) = gcd(b, a mod b)</code>, stopping when <code>b = 0</code>) for <code>a = 252</code> and <code>b = 105</code>. Enter the exact final returned value of <code>gcd(252, 105)</code>.",
    placeholder: "Enter integer value",
    acceptedAnswers: ["21"],
    displayAnswer: "21",
    explanation: "Step 1: <code>252 mod 105 = 42</code> → <code>(105, 42)</code>.<br>Step 2: <code>105 mod 42 = 21</code> → <code>(42, 21)</code>.<br>Step 3: <code>42 mod 21 = 0</code> → <code>(21, 0)</code>.<br>Step 4: <code>b = 0</code> reached → terminates and returns <strong>21</strong>."
  },

  // =========================================================================
  // CHAPTER 2 — PRACTICAL LINE-BY-LINE FREQUENCY COUNTING (Task Part 2: Q5–Q8)
  // =========================================================================
  {
    id: 6,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q5 — Section 2 (Count_Evens)",
    question: "For <code>Count_Evens(A, n)</code> below in the <strong>worst case</strong> (all elements are even), how many times does Line 2 (<code>for</code> header) execute, and what is the exact step function <code>f(n)</code> and Big-O?",
    code: `1. Count = 0
2. for i = 0 to n - 1 do
3.     if A[i] % 2 == 0 then
4.         Count = Count + 1
5. return Count`,
    options: [
      "Line 2 runs n times; f(n) = 2n + 1; O(n)",
      "Line 2 runs n + 1 times; f(n) = 4n + 3 (or 3n + 3); O(n)",
      "Line 2 runs n − 1 times; f(n) = n² + 2; O(n²)",
      "Line 2 runs 1 time; f(n) = n + 3; O(1)"
    ],
    answer: 1,
    explanation: "Line 1 = <code>1</code>; Line 2 = <code>n + 1</code> (n true passes + 1 exit check); Line 3 = <code>n</code>; Line 4 = <code>2n</code> (add & assign per pass, or <code>n</code>); Line 5 = <code>1</code>. Total <code>f(n) = 1 + (n+1) + n + 2n + 1 = 4n + 3</code> → <strong>O(n)</strong>."
  },
  {
    id: 7,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q6(a) — Section 2 (Is_Sorted)",
    question: "In <code>Is_Sorted(A, n)</code> below, why must the loop iterate up to <code>n - 2</code> instead of <code>n - 1</code>?",
    code: `1. for i = 0 to n - 2 do
2.     if A[i] > A[i + 1] then
3.         return false
4. return true`,
    options: [
      "To skip the last two elements and make the algorithm O(1)",
      "Because Line 2 accesses A[i + 1]; if i reached n − 1, A[i + 1] would access A[n], causing an Index Out of Bounds error",
      "Because arrays in pseudocode always ignore index n − 1",
      "To guarantee that Line 3 executes at least once"
    ],
    answer: 1,
    explanation: "Since Line 2 compares adjacent elements <code>A[i]</code> and <code>A[i + 1]</code>, the highest valid index for <code>i + 1</code> is <code>n − 1</code>, which requires <code>i ≤ n − 2</code>. Allowing <code>i = n − 1</code> would read invalid memory at <code>A[n]</code> (<strong>Index Out of Bounds</strong>)."
  },
  {
    id: 8,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q6(b–c) — Section 2 (Is_Sorted Worst Case)",
    question: "For <code>Is_Sorted(A, n)</code> in the <strong>worst case</strong> (array is already completely sorted), what are the execution counts of Lines 1–4 and the resulting exact step function <code>f(n)</code>?",
    code: `1. for i = 0 to n - 2 do
2.     if A[i] > A[i + 1] then
3.         return false
4. return true`,
    options: [
      "Line 1: n, Line 2: n − 1, Line 3: 0, Line 4: 1  ⇒  f(n) = 2n, O(n)",
      "Line 1: n + 1, Line 2: n, Line 3: n, Line 4: 0  ⇒  f(n) = 3n + 1, O(n)",
      "Line 1: n − 2, Line 2: n − 2, Line 3: 1, Line 4: 1  ⇒  f(n) = 2n − 2, O(n)",
      "Line 1: 1, Line 2: 1, Line 3: 1, Line 4: 0  ⇒  f(n) = 3, O(1)"
    ],
    answer: 0,
    explanation: "When sorted: Line 1 executes <code>(n − 1) + 1 = n</code> times; Line 2 executes <code>n − 1</code> times (always false); Line 3 executes <code>0</code> times; Line 4 executes <code>1</code> time. Exact step function: <code>f(n) = n + (n − 1) + 0 + 1 = 2n</code> → <strong>O(n)</strong>."
  },
  {
    id: 9,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q7 — Section 2 (Reverse_Array)",
    question: "Consider <code>Reverse_Array(A, n)</code> below. How many iterations does the <code>while</code> loop body execute in terms of <code>n</code>, how many times is Line 3 (<code>while</code> condition) checked, and what is the Big-O complexity?",
    code: `1. i = 0
2. j = n - 1
3. while (i < j) do
4.     Swap(A[i], A[j])
5.     i = i + 1
6.     j = j - 1`,
    options: [
      "n iterations; Line 3 runs n + 1 times; O(n²)",
      "⌊n / 2⌋ iterations; Line 3 runs ⌊n / 2⌋ + 1 times; O(n)",
      "log₂ n iterations; Line 3 runs log₂ n + 1 times; O(log n)",
      "n − 1 iterations; Line 3 runs n times; O(1)"
    ],
    answer: 1,
    explanation: "Pointers <code>i</code> and <code>j</code> start at opposite ends and move inward by 1 step each iteration, meeting in the middle after exactly <strong>⌊n / 2⌋ iterations</strong>. Line 3 checks <code>⌊n / 2⌋ + 1</code> times. Total step function is linear (<code>3n + 3</code> or <code>2n + 3</code>) → <strong>O(n)</strong>."
  },
  {
    id: 10,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q8 — Section 2 (Find_Common_Elements)",
    question: "For <code>Find_Common_Elements(A, B, n, m)</code> below in the worst case (all pairs match), what is the frequency count of Line 2 (inner loop header), the exact step function <code>f(n, m)</code>, and the Big-O complexity?",
    code: `1. for i = 0 to n - 1 do
2.     for j = 0 to m - 1 do
3.         if A[i] == B[j] then
4.             print(A[i])`,
    options: [
      "Line 2: m + 1; f(n, m) = n + m + 2; O(n + m)",
      "Line 2: n(m + 1) = nm + n; f(n, m) = 3nm + 2n + 1; O(nm)",
      "Line 2: nm; f(n, m) = 2nm + n; O(n² + m²)",
      "Line 2: n + 1; f(n, m) = nm + 1; O(log(nm))"
    ],
    answer: 1,
    explanation: "Line 1 = <code>n + 1</code>; Line 2 = <code>n(m + 1) = nm + n</code>; Line 3 = <code>nm</code>; Line 4 (worst case) = <code>nm</code>. Summing: <code>f(n, m) = (n + 1) + (nm + n) + nm + nm = 3nm + 2n + 1</code> → <strong>O(nm)</strong> (or <code>O(n²)</code> when <code>n = m</code>)."
  },
  {
    id: 11,
    chapter: 2,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q6(b) — Section 2 (Is_Sorted Worst Case)",
    question: "True or False: In the worst case of <code>Is_Sorted(A, n)</code> (when the input array is already sorted), the <code>return false</code> statement executes <code>n − 1</code> times.",
    answer: false,
    explanation: "<strong>False.</strong> When the array is already sorted, <code>A[i] > A[i + 1]</code> is never true, so <code>return false</code> executes <strong>0 times</strong>, and <code>return true</code> executes once at the end."
  },

  // =========================================================================
  // CHAPTER 3 — SUMMATIONS, DEPENDENT LOOPS & RECURRENCE TREES (Task Parts 3–4)
  // =========================================================================
  {
    id: 12,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q9 — Section 3 Notebook (Closed-Form Summations)",
    question: "Which option states the exact closed-form formulas for all four summations in Task Q9: <code>∑[1..n] c</code>, <code>∑[1..n] i</code>, <code>∑[1..n] i²</code>, and <code>∑[0..n−1] 2ⁱ</code>?",
    options: [
      "c·n,   n(n + 1)/2,   n(n + 1)(2n + 1)/6,   2ⁿ − 1",
      "c,   n²/2,   n³/6,   2ⁿ",
      "c·n,   n(n − 1)/2,   n²(n + 1)/4,   2^(n+1)",
      "c + n,   n(n + 1)/2,   n(n + 1)(2n + 1)/2,   2^(n−1) − 1"
    ],
    answer: 0,
    explanation: "Exact closed forms from Section 3:<br>1) <code>∑[i=1..n] c = c·n</code><br>2) <code>∑[i=1..n] i = n(n+1)/2</code><br>3) <code>∑[i=1..n] i² = n(n+1)(2n+1)/6</code><br>4) <code>∑[i=0..n-1] 2ⁱ = 2ⁿ − 1</code>."
  },
  {
    id: 13,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q10 — Section 3 Notebook (PrintMatrixTraingle & squareal)",
    question: "Determine the tight asymptotic bounds of the two dependent-loop routines from Task Q10: <code>PrintMatrixTraingle(n)</code> and <code>squareal(n)</code>:",
    code: `// (a) PrintMatrixTraingle(n)          // (b) squareal(n)
for (int i = 1; i <= n; i++)           for (int i = 1; i <= n; i++)
    for (int j = 1; j <= i; j++)           for (int j = 1; j <= i * i; j++)
        cout << "*";                           print("*");`,
    options: [
      "PrintMatrixTraingle: Θ(n);   squareal: Θ(n²)",
      "PrintMatrixTraingle: Θ(n²);   squareal: Θ(n³)",
      "PrintMatrixTraingle: Θ(n log n);   squareal: Θ(n² log n)",
      "PrintMatrixTraingle: Θ(n²);   squareal: Θ(n⁴)"
    ],
    answer: 1,
    explanation: "<code>PrintMatrixTraingle</code> evaluates <code>∑[i=1..n] i = n(n+1)/2 = Θ(n²)</code>.<br><code>squareal</code> evaluates <code>∑[i=1..n] i² = n(n+1)(2n+1)/6 = (1/3)n³ + ... = Θ(n³)</code>!"
  },
  {
    id: 14,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q11 — Section 1 & Section 3 (Logarithmic Loop)",
    question: "For the doubling loop below, what sequence of values does <code>i</code> take, how many iterations <code>m</code> run before <code>i ≥ n</code>, and what is the tight bound?",
    code: `int i = 1;
while (i < n) {
    operation();
    i = i * 2;
}`,
    options: [
      "i = 1, 2, 3, ..., n;   m = n;   Θ(n)",
      "i = 2⁰, 2¹, 2², ..., 2ᵐ;   m = ⌈log₂ n⌉;   Θ(log n)",
      "i = 1, 4, 9, ..., m²;   m = √n;   Θ(√n)",
      "i = 2, 4, 6, ..., 2m;   m = n/2;   Θ(n)"
    ],
    answer: 1,
    explanation: "After step <code>k</code>, <code>i = 2ᵏ</code>. The loop halts when <code>2ᵐ ≥ n ⇒ m = ⌈log₂ n⌉</code> iterations, giving tight bound <strong>Θ(log n)</strong>."
  },
  {
    id: 15,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Student Task Q12 — Section 3 Notebook (Increasing Geometric Tree)",
    question: "Solve <code>T(n) = 2T(n/2) + 10</code> (with <code>T(1) = 10</code>) using the Recursion Tree & Geometric Series method. What are the costs at Levels 0, 1, 2, the common ratio <code>r</code>, and the tight bound?",
    options: [
      "Levels: 10, 10, 10;  r = 1;  Θ(log n)",
      "Levels: 10, 20, 40;  r = 2 > 1 (increasing, leaf-dominated);  T(n) = 10(n − 1) = Θ(n)",
      "Levels: 10, 20, 40;  r = 2 > 1;  Θ(n log n)",
      "Levels: 10, 5, 2.5;  r = 1/2 < 1 (root-dominated);  Θ(1)"
    ],
    answer: 1,
    explanation: "Level 0 = <code>10</code>, Level 1 = <code>2×10 = 20</code>, Level 2 = <code>4×10 = 40</code> → common ratio <strong>r = 2 > 1</strong> (increasing geometric series). With height <code>h = log₂ n</code>: <code>Sum = 10[(1 − 2^(log₂ n)) / (1 − 2)] = 10(n − 1) = Θ(n)</code>."
  },
  {
    id: 16,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Student Task Q13 — Section 3 Notebook (Decreasing Geometric Tree)",
    question: "Solve <code>T(n) = 3T(n/3) + n²</code> using the Recursion Tree & Infinite Decreasing Geometric Series bound <code>T(n) ≤ a₁ / (1 − r)</code>. What are Levels 0, 1, 2, the ratio <code>r</code>, and the final bound?",
    options: [
      "Levels: n², n², n²;  r = 1;  Θ(n² log n)",
      "Levels: n², (1/3)n², (1/9)n²;  r = 1/3 < 1;  T(n) ≤ (3/2)n² ⇒ Θ(n²) (root-dominated)",
      "Levels: n², 3n², 9n²;  r = 3 > 1;  Θ(n³)",
      "Levels: n², (1/9)n², (1/81)n²;  r = 1/9;  Θ(n)"
    ],
    answer: 1,
    explanation: "Level 0 = <code>n²</code>; Level 1 = <code>3(n/3)² = (1/3)n²</code>; Level 2 = <code>9(n/9)² = (1/9)n²</code>. Ratio <strong>r = 1/3 < 1</strong>. Infinite sum bound: <code>T(n) ≤ n² / (1 − 1/3) = (3/2)n²</code> → dominated by root level → <strong>Θ(n²)</strong>."
  },
  {
    id: 17,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q14 & Q15 — Section 3 Notebook (Fibonacci & Arithmetic Recurrences)",
    question: "Compare the two subtractive recurrences from Task Q14 and Q15: Naive Fibonacci <code>T₁(n) = T₁(n − 1) + T₁(n − 2) + 1</code> and <code>T₂(n) = T₂(n − 1) + n</code>. What are their series types and asymptotic bounds?",
    options: [
      "T₁: Geometric sum ∑[0..n] 2ⁱ = 2^(n+1) − 1 ⇒ O(2ⁿ);   T₂: Arithmetic sum n(n+1)/2 ⇒ Θ(n²)",
      "T₁: Arithmetic sum ⇒ Θ(n²);   T₂: Geometric sum ⇒ O(2ⁿ)",
      "T₁: O(n log n);   T₂: Θ(n)",
      "T₁: O(n²);   T₂: Θ(n log n)"
    ],
    answer: 0,
    explanation: "For Naive Fibonacci, tree height is <code>h = n</code> with level work <code>1, 2, 4, ..., 2ⁿ</code> → <code>∑[0..n] 2ⁱ = 2^(n+1) − 1 = O(2ⁿ)</code>.<br>For <code>T₂(n) = T₂(n−1) + n</code>, expanding yields the arithmetic series <code>1 + 2 + ... + n = n(n+1)/2 = Θ(n²)</code>."
  },

  // =========================================================================
  // CHAPTER 4 — CORE LECTURE ALGORITHMS & DETAILED TRACES (Task Part 5: Q17–Q19)
  // =========================================================================
  {
    id: 18,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q17(b) — Lecture 4 (Binary Search Negative Return)",
    question: "Trace Binary Search for the missing target key <code>K = 54</code> in the sorted 13-element array below. Using the lecture formula <code>Return Value = -(insertion_point) - 1</code>, enter the exact negative integer returned.",
    htmlExtra: `<table class="q-table compact-table">
      <thead><tr><th>Idx</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead>
      <tbody><tr><td><strong>A[i]</strong></td><td>2</td><td>4</td><td>7</td><td>10</td><td>11</td><td>45</td><td>50</td><td>59</td><td>60</td><td>66</td><td>69</td><td>70</td><td>79</td></tr></tbody>
    </table>`,
    placeholder: "Enter exact integer (e.g., -8)",
    acceptedAnswers: ["-8"],
    displayAnswer: "-8",
    explanation: "Step 1: low=0, high=12, mid=6 (50 < 54 → low=7).<br>Step 2: low=7, high=12, mid=9 (66 > 54 → high=8).<br>Step 3: low=7, high=8, mid=7 (59 > 54 → high=6).<br>Loop halts with insertion point = <strong>7</strong> (between 50 and 59). Return Value = <code>-(7) - 1 = -8</code>."
  },
  {
    id: 19,
    chapter: 4,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q17(a–c) — Lecture 4 (Binary Search Termination & Recovery)",
    question: "In Binary Search on <code>K = 54</code> above, what exact condition terminates the search loop, and how does the caller recover the insertion index from the returned value <code>ret = -8</code>?",
    options: [
      "Stops when low == high; recovery formula: -(ret − 1) = 9",
      "Stops when low > high (7 > 6); recovery formula: -(ret + 1) = -(-8 + 1) = 7",
      "Stops when mid == 0; recovery formula: |ret| = 8",
      "Stops when A[mid] == 0; recovery formula: ret + 13 = 5"
    ],
    answer: 1,
    explanation: "The loop terminates when the interval becomes empty: <strong>low > high</strong> (here <code>7 > 6</code>). To recover the insertion point from <code>ret = -(pos) - 1</code>, the caller computes <code>-(ret + 1) = -(-8 + 1) = 7</code>."
  },
  {
    id: 20,
    chapter: 4,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q18(a) — Lecture 5 (Selection Sort Pass Trace)",
    question: "Trace <strong>Selection Sort</strong> on the Task Q18 array <code>A = [9, 5, 4, 8, 1, 2]</code>. What is the exact state of array <code>A</code> at the end of <strong>Pass 1</strong> (after Pass 0 and Pass 1 both complete)?",
    options: [
      "[1, 5, 4, 8, 9, 2]",
      "[1, 2, 4, 8, 9, 5]",
      "[1, 2, 4, 5, 9, 8]",
      "[1, 2, 4, 5, 8, 9]"
    ],
    answer: 1,
    explanation: "<strong>Pass 0:</strong> min is <code>1</code> at index 4 → swap <code>A[0], A[4]</code> → <code>[1, 5, 4, 8, 9, 2]</code>.<br><strong>Pass 1:</strong> scan <code>[5, 4, 8, 9, 2]</code>, min is <code>2</code> at index 5 → swap <code>A[1], A[5]</code> → <strong>[1, 2, 4, 8, 9, 5]</strong>."
  },
  {
    id: 21,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Student Task Q18(b) — Lecture 5 (Selection Sort Comparisons)",
    question: "For Selection Sort on <code>A = [9, 5, 4, 8, 1, 2]</code> (<code>n = 6</code>), enter the exact total number of key comparisons performed across all passes.",
    placeholder: "Enter integer",
    acceptedAnswers: ["15"],
    displayAnswer: "15 comparisons",
    explanation: "Selection Sort performs <code>5 + 4 + 3 + 2 + 1 = n(n − 1) / 2 = 6 × 5 / 2 = 15</code> key comparisons across its 5 passes."
  },
  {
    id: 22,
    chapter: 4,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Student Task Q18(b) — Lecture 5 (Comparison Invariance Principle)",
    question: "True or False: In Selection Sort, if the input array is already completely sorted (<code>[1, 2, 4, 5, 8, 9]</code>), the number of key comparisons decreases significantly below <code>n(n − 1) / 2</code>.",
    answer: false,
    explanation: "<strong>False (Comparison Invariance Principle).</strong> Selection Sort has no early-exit check; it unconditionally scans the remaining unsorted subarray on every pass. Even on a sorted array, it performs strictly <code>n(n − 1) / 2 = 15</code> comparisons (<code>Θ(n²)</code>); only swaps drop to 0."
  },
  {
    id: 23,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Hard",
    source: "Student Task Q19 — Lecture 5 (Quicksort Lomuto Partitioning)",
    question: "Trace Lomuto <code>PARTITION(A, 0, 7)</code> on <code>A = [2, 8, 7, 1, 3, 5, 6, 4]</code> with pivot <code>x = A[7] = 4</code> and initial <code>i = -1</code>. Enter the exact final returned 0-based pivot index <code>q</code>.",
    placeholder: "Enter 0-based index (e.g., 3)",
    acceptedAnswers: ["3"],
    displayAnswer: "q = 3 (Array: [2, 1, 3, 4, 7, 5, 6, 8])",
    explanation: "Elements ≤ 4: <code>j=0</code> (2 → i=0), <code>j=3</code> (1 → i=1, swap A[1],A[3]), <code>j=4</code> (3 → i=2, swap A[2],A[4]). Final swap exchanges <code>A[i+1]=A[3]</code> (8) with pivot <code>A[7]</code> (4) → <code>[2, 1, 3, 4, 7, 5, 6, 8]</code>. Returned pivot index <strong>q = 3</strong>."
  },

  // =========================================================================
  // CHAPTER 5 — GREEDY ALGORITHMS (7 Questions · 14 Marks) — TEXTBOOK CH 5
  // =========================================================================
  {
    id: 24,
    chapter: 5,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 5 Sec 5.1 & Quick Check (pp. 41, 47)",
    question: "True or False: Every greedy algorithm is guaranteed to produce a globally optimal solution.",
    answer: false,
    explanation: "<strong>False.</strong> As warned in Section 5.1 (p. 41): <em>A greedy rule is not automatically optimal.</em> For example, sorting by value/weight ratio fails on 0/1 Knapsack. Correctness requires proving the Greedy-Choice Property (typically via an Exchange Argument)."
  },
  {
    id: 25,
    chapter: 5,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 5 Sec 5.2–5.3 & Problem 19 (pp. 41, 46–48)",
    question: "Which greedy rule optimally solves <strong>Activity Selection</strong>, and which proof technique establishes its Greedy-Choice Property?",
    options: [
      "Choose the shortest-duration activity; proven via Master Theorem",
      "Choose the compatible activity with the earliest finishing time (fₐ ≤ f_b); proven via an Exchange Argument",
      "Choose the activity with the earliest start time; proven via Dynamic Programming",
      "Choose the longest-duration activity; proven via Backtracking"
    ],
    answer: 1,
    explanation: "<strong>Activity Selection</strong> always selects the compatible activity with the <strong>earliest finish time</strong> (<code>fₐ ≤ f_b</code>). An <strong>Exchange Argument</strong> replaces the first activity <code>b</code> of any optimal solution <code>O</code> with greedy choice <code>a</code> while preserving feasibility and optimality."
  },
  {
    id: 26,
    chapter: 5,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 5 Sec 5.4 & Problem 20 (pp. 42, 48–50)",
    question: "Solve Textbook Problem 20 for <strong>Fractional Knapsack</strong> with <strong>Capacity = 10</strong> using the value/weight ratio greedy rule on the items below. Enter the exact maximum total value obtained.",
    htmlExtra: KNAPSACK_TABLE_HTML,
    placeholder: "Enter numeric value (e.g., 76)",
    acceptedAnswers: ["76", "$76"],
    displayAnswer: "76",
    explanation: "Sorted by decreasing ratio: Item 1 (10) > Item 2 (6) > Item 3 (5) > Item 4 (4).<br>Take 100% of Item 1: weight 4, value 40 (remaining capacity = <code>10 − 4 = 6</code>).<br>Take <code>6/7</code> of Item 2: weight 6, value <code>(6/7) × 42 = 36</code>.<br>Total value = <code>40 + 36 = 76</code>. *(Note: unlike Fractional Knapsack, this ratio rule is NOT optimal for 0/1 Knapsack!)*"
  },
  {
    id: 27,
    chapter: 5,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 5 Sec 5.5 & Problem 21 (pp. 42–43, 51–53)",
    question: "Run <strong>Prim's Algorithm</strong> (growing a single tree via minimum crossing edge) starting from vertex <code>A</code> on Textbook Figure 5.1 below. What is the exact chronological order of the 5 edges added to the MST?",
    htmlExtra: FIGURE_5_1_SVG,
    options: [
      "A–B, B–D, D–E, E–F, C–E",
      "A–D, D–B, B–C, C–E, E–F",
      "B–D, E–F, A–D, C–E, B–C",
      "A–D, D–E, E–F, C–E, B–C"
    ],
    answer: 1,
    explanation: "Starting at <code>{A}</code>:<br>1. Cheapest edge from <code>{A}</code>: <strong>A–D (2)</strong> → <code>{A,D}</code>.<br>2. Cheapest crossing edge: <strong>D–B (1)</strong> → <code>{A,D,B}</code>.<br>3. Cheapest crossing edge: <strong>B–C (3)</strong> → <code>{A,D,B,C}</code>.<br>4. Cheapest crossing edge: <strong>C–E (2)</strong> → <code>{A,D,B,C,E}</code>.<br>5. Cheapest crossing edge: <strong>E–F (1)</strong> → all 6 vertices connected!"
  },
  {
    id: 28,
    chapter: 5,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 5 Problem 21 — MST Weight (pp. 51–54)",
    question: "For the weighted graph in Textbook Figure 5.1 below (<code>|V| = 6</code> vertices), what is the exact total edge weight <code>W(MST)</code> of the Minimum Spanning Tree produced by both Prim's and Kruskal's algorithms?",
    htmlExtra: FIGURE_5_1_SVG,
    placeholder: "Enter total MST weight",
    acceptedAnswers: ["9"],
    displayAnswer: "9",
    explanation: "Both Prim and Kruskal select the same <code>|V| − 1 = 5</code> edges: <code>B–D (1), E–F (1), A–D (2), C–E (2), B–C (3)</code>. Total MST weight <code>W(MST) = 1 + 1 + 2 + 2 + 3 = 9</code>."
  },
  {
    id: 29,
    chapter: 5,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 5 Sec 5.6 & Problem 21 (pp. 43–44, 53–54)",
    question: "In <strong>Kruskal's Algorithm</strong>, what data structure detects cycles efficiently (and with what two operations), and which 3 edges from Figure 5.1 are <em>rejected</em> because they form cycles?",
    htmlExtra: FIGURE_5_1_SVG,
    options: [
      "Priority Queue (Insert, Extract-Min); rejected: B–D, E–F, A–D",
      "Union-Find / Disjoint Set Union (Find, Union); rejected: A–B (4), D–E (4), C–F (5)",
      "Stack (Push, Pop); rejected: B–C (3), C–E (2), A–B (4)",
      "Hash Table (Put, Get); rejected: A–D (2), D–E (4), C–F (5)"
    ],
    answer: 1,
    explanation: "Kruskal sorts all edges in nondecreasing weight order and uses <strong>Union-Find</strong> (<code>Find</code> to check component membership, <code>Union</code> to merge components). After adding the 5 lightest edges, <strong>A–B (4)</strong>, <strong>D–E (4)</strong>, and <strong>C–F (5)</strong> connect already-linked components and are rejected."
  },
  {
    id: 30,
    chapter: 5,
    type: "input",
    marks: 2,
    difficulty: "Hard",
    source: "Textbook Ch 5 Sec 5.7 & Figure 5.1 (pp. 44–47)",
    question: "Run <strong>Dijkstra's Algorithm</strong> (requires nonnegative edge weights & edge relaxation <code>d(v) > d(u) + w(u,v)</code>) on Textbook Figure 5.1 below from source vertex <code>A</code> (<code>d(A) = 0</code>). Enter the exact shortest-path distance <code>d(F)</code> from <code>A</code> to <code>F</code>.",
    htmlExtra: FIGURE_5_1_SVG,
    placeholder: "Enter shortest distance d(F)",
    acceptedAnswers: ["7"],
    displayAnswer: "7 (Path: A → D → E → F)",
    explanation: "Step-by-step Dijkstra from <code>A</code>:<br>1. Settle <code>A (0)</code>: <code>d(B)=4, d(D)=2</code>.<br>2. Settle <code>D (2)</code>: relax <code>d(B)=min(4, 2+1)=3</code>, <code>d(E)=2+4=6</code>.<br>3. Settle <code>B (3)</code>: <code>d(C)=3+3=6</code>.<br>4. Settle <code>C (6)</code>: <code>d(E)=min(6, 6+2)=6</code>, <code>d(F)=6+5=11</code>.<br>5. Settle <code>E (6)</code>: relax <code>d(F)=min(11, 6+1)=7</code>.<br>6. Settle <code>F (7)</code>.<br>Shortest path: <code>A → D → E → F</code> with cost <strong>2 + 4 + 1 = 7</strong>."
  }
];
