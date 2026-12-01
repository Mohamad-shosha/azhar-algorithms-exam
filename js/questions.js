/**
 * ============================================================================
 *  CURATED 5-CHAPTER ALGORITHMS EXAM BANK (30 QUESTIONS / 60 MARKS)
 *  Course: Design and Analysis of Algorithms — Al-Azhar University (FCAI)
 *  Supervised by: Eng. Mohamed Shosha
 *  Sources:
 *    - Official Lectures 1–5 & Practical Exam Suite (Chapters 1–4)
 *    - Textbook: Design and Analysis of Algorithms (Dr. Amany Naim & Dr. Eman Zaky, pp. 1–54)
 * ============================================================================
 */

window.EXAM_CHAPTERS = [
  {
    id: 1,
    code: "Ch 1",
    title: "Introduction & Algorithmic Foundations",
    shortTitle: "Ch 1: Foundations",
    pages: "Textbook pp. 4–10 · Lec 1–2",
    studyTip: "Review the 6 algorithm criteria, Algorithm vs Program table, RAM model, Sequential Search trace, and Euclid's GCD.",
    color: "#3b82f6"
  },
  {
    id: 2,
    code: "Ch 2",
    title: "Mathematical Foundations & Recurrences",
    shortTitle: "Ch 2: Recurrences",
    pages: "Textbook pp. 11–20 · Lec 2–3",
    studyTip: "Revise growth hierarchy, closed-form summations, Substitution Method base-case fixes, Recursion Trees, and Master Theorem cases.",
    color: "#8b5cf6"
  },
  {
    id: 3,
    code: "Ch 3",
    title: "Asymptotic Notations & Loop Analysis",
    shortTitle: "Ch 3: Asymptotics",
    pages: "Textbook pp. 21–30 · Lec 2–3",
    studyTip: "Practice formal Big-O/Ω/Θ constant proofs, Little-o limit tests, dependent nested-loop summations, and BST bounds.",
    color: "#06b6d4"
  },
  {
    id: 4,
    code: "Ch 4",
    title: "Divide & Conquer and Sorting Algorithms",
    shortTitle: "Ch 4: Divide & Conquer",
    pages: "Textbook pp. 31–40 · Lec 4–5",
    studyTip: "Trace Binary Search negative returns, Merge Sort on [7,2,9,4,1,6], Strassen's recurrence, Selection Sort, and Lomuto Partitioning.",
    color: "#f59e0b"
  },
  {
    id: 5,
    code: "Ch 5",
    title: "Greedy Algorithms (MST, Knapsack, Dijkstra)",
    shortTitle: "Ch 5: Greedy Algorithms",
    pages: "Textbook pp. 41–54 · Lec 7–8",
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
  // CHAPTER 1 — INTRODUCTION & FOUNDATIONS (5 Questions · 10 Marks)
  // =========================================================================
  {
    id: 1,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 1 Quick Check & Lecture 1",
    question: "Which characteristic of a good algorithm specifically guarantees that every step has a single, unambiguous, and clear meaning?",
    options: ["Correctness", "Definiteness", "Generality", "Stability"],
    answer: 1,
    explanation: "<strong>Definiteness</strong> requires that every operation in the algorithm is completely unambiguous and precisely defined. Correctness ensures the output matches the specification, Generality covers the intended input domain, and Finiteness guarantees termination."
  },
  {
    id: 2,
    chapter: 1,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 1 Quick Check & Lecture 1",
    question: "What is the primary purpose of using the Random-Access Machine (RAM) model in algorithm analysis?",
    options: [
      "To model 3D graphics hardware and GPU pipelines",
      "To automatically eliminate loops from source code",
      "To abstract away machine-dependent architectural details and analyze cost growth uniformly",
      "To prove that problems are NP-complete"
    ],
    answer: 2,
    explanation: "The <strong>RAM model</strong> is a simplified sequential computer abstraction where primitive operations (arithmetic, comparisons, array indexing) take constant O(1) unit time, allowing cost analysis independent of specific CPUs or compilers."
  },
  {
    id: 3,
    chapter: 1,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 1 Sec 1.2 & Quick Check",
    question: "True or False: A program and an algorithm are exactly the same thing.",
    answer: false,
    explanation: "<strong>False.</strong> An <em>algorithm</em> is an abstract, language-independent mathematical procedure validated via proofs. A <em>program</em> is a concrete implementation in a specific programming language (Java, C++, etc.) validated by testing and execution."
  },
  {
    id: 4,
    chapter: 1,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 1 Problem 2 & Sec 1.6",
    question: "Trace Sequential Search from left to right on <code>A = [4, 9, 2, 7, 5]</code> searching for target key <code>K = 7</code>. Enter the exact total number of key comparisons performed until the key is found.",
    placeholder: "Enter integer (e.g., 4)",
    acceptedAnswers: ["4"],
    displayAnswer: "4 comparisons",
    explanation: "Sequential Search inspects left to right: Step 1: <code>4 ≠ 7</code>; Step 2: <code>9 ≠ 7</code>; Step 3: <code>2 ≠ 7</code>; Step 4: <code>7 = 7</code> (Found at index 3 / 1-based position 4). Total comparisons = <strong>4</strong>."
  },
  {
    id: 5,
    chapter: 1,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 1 & Textbook Ch 1 Sec 1.7",
    question: "Using Euclid's GCD Algorithm (<code>gcd(a, b) = gcd(b, a mod b)</code> with base case <code>gcd(a, 0) = a</code>), compute the exact returned value of <code>gcd(252, 105)</code>.",
    placeholder: "Enter integer value",
    acceptedAnswers: ["21"],
    displayAnswer: "21",
    explanation: "Step 1: <code>252 mod 105 = 42</code> → <code>gcd(105, 42)</code>.<br>Step 2: <code>105 mod 42 = 21</code> → <code>gcd(42, 21)</code>.<br>Step 3: <code>42 mod 21 = 0</code> → <code>gcd(21, 0)</code>.<br>Base condition <code>b = 0</code> reached → returns <strong>21</strong>."
  },

  // =========================================================================
  // CHAPTER 2 — MATHEMATICAL FOUNDATIONS & RECURRENCES (6 Questions · 12 Marks)
  // =========================================================================
  {
    id: 6,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Easy",
    source: "Lecture 2 & Textbook Ch 2 Sec 2.2",
    question: "Which ordering correctly ranks the following 6 standard growth functions in <strong>strictly increasing</strong> asymptotic order?",
    options: [
      "1 < n < log₂ n < n log₂ n < n² < 2ⁿ",
      "1 < log₂ n < n < n log₂ n < n² < 2ⁿ",
      "log₂ n < 1 < n < n² < n log₂ n < 2ⁿ",
      "1 < log₂ n < n log₂ n < n < 2ⁿ < n²"
    ],
    answer: 1,
    explanation: "The standard asymptotic growth hierarchy is: <code>1 < log₂ n < n < n log₂ n < n² < n³ < 2ⁿ < n!</code>."
  },
  {
    id: 7,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 2 Sec 2.3 — Essential Summations",
    question: "According to the textbook's Essential Summations table, what are the exact closed forms of <code>∑(i=1 to n) i²</code> and <code>∑(i=0 to k) 2ⁱ</code> respectively?",
    options: [
      "n(n + 1) / 2   and   2ᵏ",
      "n(n + 1)(2n + 1) / 6   and   2^(k+1) − 1",
      "n²(n + 1) / 4   and   2ᵏ − 1",
      "n(n + 1)(2n + 1) / 2   and   2^(k+1)"
    ],
    answer: 1,
    explanation: "Standard textbook summations (p. 12): <code>∑[i=1..n] i² = n(n+1)(2n+1)/6</code> and geometric sum <code>∑[i=0..k] 2ⁱ = 2^(k+1) − 1</code>."
  },
  {
    id: 8,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 3 & Textbook Ch 2 Sec 2.4",
    question: "Consider the recursive routine below where <code>n = high - low + 1</code>. What is its recurrence relation and tight asymptotic solution?",
    code: `public static int findMax(int[] arr, int low, int high) {
    if (low >= high) return arr[low];
    int mid = (low + high) / 2;
    int leftMax  = findMax(arr, low, mid);
    int rightMax = findMax(arr, mid + 1, high);
    return Math.max(leftMax, rightMax);
}`,
    options: [
      "T(n) = T(n/2) + Θ(1)  ⇒  Θ(log n)",
      "T(n) = 2T(n/2) + Θ(1)  ⇒  Θ(n)",
      "T(n) = 2T(n/2) + Θ(n)  ⇒  Θ(n log n)",
      "T(n) = 2T(n − 1) + Θ(1)  ⇒  Θ(2ⁿ)"
    ],
    answer: 1,
    explanation: "The method makes <code>a = 2</code> recursive calls of size <code>n/2</code> (<code>b = 2</code>) and performs <code>Θ(1)</code> combine work. By Master Theorem Case 1 (<code>n^(log₂ 2) = n</code> dominates <code>Θ(1)</code>), <strong>T(n) = Θ(n)</strong>."
  },
  {
    id: 9,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Textbook Ch 2 Problem 4 & Sec 2.5",
    question: "In the Substitution Method proof that <code>T(n) = 2T(n/2) + n</code> is <code>O(n log₂ n)</code> (with <code>T(1) = 1</code>), why does the bound <code>c·n·log₂ n</code> fail directly at <code>n = 1</code>, and how does the textbook resolve it?",
    options: [
      "Because log₂(1) = 1; fixed by setting c = 0",
      "Because log₂(1) = 0 makes c·1·log₂(1) = 0 < T(1) = 1; fixed by starting induction at n₀ ≥ 2 or adjusting the bound to c·n·log₂ n + d·n",
      "Because division by 2 is undefined for n = 1; fixed by replacing n/2 with n − 1",
      "The base case never fails at n = 1 for c ≥ 1"
    ],
    answer: 1,
    explanation: "At <code>n = 1</code>, <code>c(1)log₂(1) = 0 < 1 = T(1)</code>. The textbook (p. 14) resolves this either by starting induction at a larger base case (<code>n₀ ≥ 2</code>) or using the adjusted bound <code>T(n) ≤ c n log₂ n + d n</code>."
  },
  {
    id: 10,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 2 Problems 5 & 6 & Quick Check",
    question: "In the Recursion Tree for <code>T(n) = 2T(n/2) + n</code>, what are the number of nodes, cost per node, and total work at <strong>Level 2</strong> (root is Level 0), and what is the height of the tree?",
    options: [
      "2 nodes, cost n/2, total work n; height n",
      "4 nodes, cost n/4, total work n; height log₂ n",
      "8 nodes, cost n/8, total work n/2; height log₂ n",
      "4 nodes, cost n/2, total work 2n; height n/2"
    ],
    answer: 1,
    explanation: "At Level <code>i</code> there are <code>2ⁱ</code> nodes each of size <code>n/2ⁱ</code>. At Level 2: <code>4</code> nodes × <code>n/4</code> = <strong>n</strong> total work. With height <code>log₂ n</code>, total work across all levels is <strong>Θ(n log n)</strong>."
  },
  {
    id: 11,
    chapter: 2,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 2 Problem 7 & Lecture 5",
    question: "Apply the Master Theorem to the textbook recurrence <code>T(n) = 4T(n/2) + n</code>. Which case applies and what is the tight asymptotic bound?",
    options: [
      "Case 1  ⇒  Θ(n²)",
      "Case 2  ⇒  Θ(n log n)",
      "Case 2  ⇒  Θ(n² log n)",
      "Case 3  ⇒  Θ(n)"
    ],
    answer: 0,
    explanation: "Here <code>a = 4, b = 2, f(n) = n</code>. Critical function: <code>n^(log₂ 4) = n²</code>. Since <code>f(n) = n = O(n^(2−ε))</code> is polynomially smaller than <code>n²</code>, <strong>Master Theorem Case 1</strong> yields <strong>T(n) = Θ(n²)</strong>."
  },

  // =========================================================================
  // CHAPTER 3 — ASYMPTOTIC NOTATIONS & LOOP ANALYSIS (6 Questions · 12 Marks)
  // =========================================================================
  {
    id: 12,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 2 & Integrated Exam B1",
    question: "To formally prove <code>f(n) = 4n² + 7n + 5 = Θ(n²)</code> for all <code>n ≥ 1</code> (finding <code>c₁·n² ≤ f(n) ≤ c₂·n²</code>), which pair of constants <code>(c₁, c₂)</code> is valid for <code>n₀ = 1</code>?",
    options: [
      "c₁ = 4,  c₂ = 16",
      "c₁ = 7,  c₂ = 12",
      "c₁ = 16,  c₂ = 4",
      "c₁ = 5,  c₂ = 11"
    ],
    answer: 0,
    explanation: "For all <code>n ≥ 1</code>: dropping positive terms gives <code>4n² ≤ f(n)</code> (<strong>c₁ = 4</strong>). Bounding lower-order terms gives <code>4n² + 7n + 5 ≤ (4 + 7 + 5)n² = 16n²</code> (<strong>c₂ = 16</strong>)."
  },
  {
    id: 13,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 3 Problem 8 & Sec 3.1",
    question: "Using the formal limit definition of <strong>Little-o</strong> notation, why does <code>n = o(n²)</code> hold?",
    options: [
      "Because lim[n→∞] (n / n²) = lim[n→∞] (1 / n) = 0",
      "Because lim[n→∞] (n / n²) = 1",
      "Because lim[n→∞] (n² / n) = 0",
      "Because n ≥ c·n² for all n ≥ 1"
    ],
    answer: 0,
    explanation: "By definition, <code>f(n) = o(g(n)) ⇔ lim[n→∞] (f(n) / g(n)) = 0</code>. Since <code>lim[n→∞] (n / n²) = lim[n→∞] (1 / n) = 0</code>, <code>n</code> grows strictly slower than <code>n²</code>."
  },
  {
    id: 14,
    chapter: 3,
    type: "tf",
    marks: 2,
    difficulty: "Easy",
    source: "Textbook Ch 3 Problem 10 & Quick Check",
    question: "True or False: Stating that <code>f(n) = O(g(n))</code> always implies that <code>f(n) = Θ(g(n))</code>.",
    answer: false,
    explanation: "<strong>False.</strong> Big-O is only an <em>upper bound</em> and need not be tight. For instance, <code>n = O(n²)</code> is true, but <code>n ≠ Θ(n²)</code> because <code>n ≠ Ω(n²)</code>."
  },
  {
    id: 15,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 2 — Loop Complexity Patterns",
    question: "Determine the exact Big-Θ time complexity of the following nested loop snippet:",
    code: `for (int i = 1; i <= n; i++) {
    for (int j = 1; j < n; j = j * 3) {
        count++;
    }
}`,
    options: ["Θ(n)", "Θ(log n)", "Θ(n log n)", "Θ(n²)"],
    answer: 2,
    explanation: "The outer loop executes <code>n</code> times. For each outer iteration, the inner loop triples <code>j</code> until reaching <code>n</code>, taking <code>Θ(log₃ n) = Θ(log n)</code> steps. Total = <strong>Θ(n log n)</strong>."
  },
  {
    id: 16,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Textbook Ch 3 Problem 9 & Sec 3.3",
    question: "Analyze the following three nested loops with dependent bounds. What is the exact tight bound for total executions of <code>operation()</code>?",
    code: `for i ← 1 to n do
    for j ← 1 to i do
        for k ← 1 to j do
            operation()`,
    options: ["Θ(n²)", "Θ(n² log n)", "Θ(n³)", "Θ(2ⁿ)"],
    answer: 2,
    explanation: "Evaluating from inside out: <code>∑[i=1..n] ∑[j=1..i] j = ∑[i=1..n] i(i+1)/2 = (1/2)[∑i² + ∑i] = n(n+1)(n+2)/6 = Θ(n³)</code>."
  },
  {
    id: 17,
    chapter: 3,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 3 — BST Complexity Analysis",
    question: "For searching a key in a Binary Search Tree (BST) storing <code>n</code> elements, what are the (1) Best-Case, (2) Worst-Case (unbalanced), and (3) Worst-Case (balanced AVL) complexities?",
    options: [
      "Best Θ(1) at root; Unbalanced Worst Θ(n); Balanced Worst Θ(log n)",
      "Best Θ(log n); Unbalanced Worst Θ(n log n); Balanced Worst Θ(1)",
      "Best Θ(1) at leaf; Unbalanced Worst Θ(n²); Balanced Worst Θ(log n)",
      "Best Θ(log n); Unbalanced Worst Θ(log n); Balanced Worst Θ(log n)"
    ],
    answer: 0,
    explanation: "Best case is <strong>Θ(1)</strong> at the root. An unbalanced (skewed) BST degrades into a chain of height <code>n</code> → <strong>Θ(n)</strong>. A balanced BST (AVL) maintains height <code>Θ(log n)</code> → <strong>Θ(log n)</strong>."
  },

  // =========================================================================
  // CHAPTER 4 — DIVIDE & CONQUER AND SORTING (6 Questions · 12 Marks)
  // =========================================================================
  {
    id: 18,
    chapter: 4,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 4 Problem 12 & Sec 4.5",
    question: "Expanding Binary Search's recurrence <code>T(n) = T(n/2) + c</code> (with <code>T(1) = 1</code>) by iteration yields what general form after <code>k</code> steps and what final tight bound?",
    options: [
      "T(n) = 2ᵏ T(n / 2ᵏ) + k·c  ⇒  Θ(n log n)",
      "T(n) = T(n / 2ᵏ) + k·c  ⇒  Θ(log n)",
      "T(n) = T(n − k) + k·c  ⇒  Θ(n)",
      "T(n) = T(n / 2ᵏ) + c  ⇒  Θ(1)"
    ],
    answer: 1,
    explanation: "Step 1: <code>T(n/2)+c</code>; Step 2: <code>T(n/4)+2c</code>; Step k: <code>T(n/2ᵏ) + k·c</code>. Setting <code>n/2ᵏ = 1 ⇒ k = log₂ n</code> gives <code>T(n) = 1 + c log₂ n = Θ(log n)</code>."
  },
  {
    id: 19,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 4 — Binary Search Negative Return Convention",
    question: "Trace Binary Search for missing key <code>K = 54</code> in the sorted 13-element array below. Under the Java/CLRS standard convention <code>-(insertion_point) - 1</code>, enter the exact negative integer returned.",
    htmlExtra: `<table class="q-table compact-table">
      <thead><tr><th>Idx</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead>
      <tbody><tr><td><strong>A[i]</strong></td><td>2</td><td>4</td><td>7</td><td>10</td><td>11</td><td>45</td><td>50</td><td>59</td><td>60</td><td>66</td><td>69</td><td>70</td><td>79</td></tr></tbody>
    </table>`,
    placeholder: "Enter exact integer (e.g., -8)",
    acceptedAnswers: ["-8"],
    displayAnswer: "-8",
    explanation: "Step 1: low=0, high=12, mid=6 (50 < 54 → low=7). Step 2: low=7, high=12, mid=9 (66 > 54 → high=8). Step 3: low=7, high=8, mid=7 (59 > 54 → high=6). Loop stops (low=7 > high=6). Insertion point = <strong>7</strong>. Return value = <code>-(7) - 1 = -8</code>."
  },
  {
    id: 20,
    chapter: 4,
    type: "mcq",
    marks: 2,
    difficulty: "Medium",
    source: "Textbook Ch 4 Problem 11 & Lecture 5 (MERGE Sentinels)",
    question: "When tracing Merge Sort on textbook array <code>A = [7, 2, 9, 4, 1, 6]</code>, which two sorted halves are combined in the final merge step, and what is Merge Sort's auxiliary space complexity?",
    options: [
      "[2, 7, 9] and [1, 4, 6]; Auxiliary Space Θ(n) (not in-place)",
      "[1, 2, 4] and [6, 7, 9]; Auxiliary Space Θ(1) (in-place)",
      "[7, 2, 9] and [4, 1, 6]; Auxiliary Space Θ(log n)",
      "[2, 9] and [1, 4, 6, 7]; Auxiliary Space Θ(n²)"
    ],
    answer: 0,
    explanation: "Left half <code>[7, 2, 9]</code> sorts to <strong>[2, 7, 9]</strong>; right half <code>[4, 1, 6]</code> sorts to <strong>[1, 4, 6]</strong>. The <code>MERGE</code> subroutine allocates temporary arrays <code>L</code> and <code>R</code> (with ∞ sentinels), requiring <strong>Θ(n)</strong> auxiliary space."
  },
  {
    id: 21,
    chapter: 4,
    type: "mcq",
    marks: 2,
    difficulty: "Hard",
    source: "Textbook Ch 4 Sec 4.6 — Strassen's Matrix Multiplication",
    question: "How many recursive multiplications does <strong>Strassen's Matrix Multiplication</strong> perform per step, and what is its recurrence and Master Theorem solution?",
    options: [
      "8 multiplications; T(n) = 8T(n/2) + Θ(n²)  ⇒  Θ(n³)",
      "7 multiplications; T(n) = 7T(n/2) + Θ(n²)  ⇒  Θ(n^(log₂ 7)) ≈ Θ(n^2.81)",
      "6 multiplications; T(n) = 6T(n/2) + Θ(n²)  ⇒  Θ(n^2.58)",
      "7 multiplications; T(n) = 7T(n/2) + Θ(n)  ⇒  Θ(n²)"
    ],
    answer: 1,
    explanation: "Strassen reduces 8 recursive sub-matrix multiplications to <strong>7</strong>: <code>T(n) = 7T(n/2) + Θ(n²)</code>. Since <code>n^(log₂ 7) ≈ n^2.807</code> polynomially dominates <code>n²</code>, Master Theorem Case 1 gives <strong>Θ(n^2.81)</strong>."
  },
  {
    id: 22,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Medium",
    source: "Lecture 5 — Selection Sort Comparison Invariance",
    question: "Trace Selection Sort on <code>A = [9, 5, 4, 8, 1, 2]</code> (<code>n = 6</code>). Enter the exact total number of key comparisons performed across all passes (note: this count is strictly invariant even on already sorted inputs).",
    placeholder: "Enter integer",
    acceptedAnswers: ["15"],
    displayAnswer: "15 comparisons",
    explanation: "Selection Sort performs <code>C(n) = n(n − 1) / 2</code> comparisons across all input orders: <code>5 + 4 + 3 + 2 + 1 = 6 × 5 / 2 = 15</code> comparisons."
  },
  {
    id: 23,
    chapter: 4,
    type: "input",
    marks: 2,
    difficulty: "Hard",
    source: "Lecture 5 — Lomuto Partitioning Trace",
    question: "Trace Lomuto <code>PARTITION(A, 0, 7)</code> on <code>A = [2, 8, 7, 1, 3, 5, 6, 4]</code> with pivot <code>x = A[7] = 4</code> and initial <code>i = -1</code>. Enter the exact final returned 0-based pivot index <code>q</code>.",
    placeholder: "Enter 0-based index (e.g., 3)",
    acceptedAnswers: ["3"],
    displayAnswer: "q = 3",
    explanation: "Elements ≤ 4 are <code>2</code> (j=0 → i=0), <code>1</code> (j=3 → i=1, swap A[1],A[3]), and <code>3</code> (j=4 → i=2, swap A[2],A[4]). Final swap exchanges <code>A[3]</code> (8) with pivot <code>A[7]</code> (4) → <code>[2, 1, 3, 4, 7, 5, 6, 8]</code>. Returned pivot index <strong>q = 3</strong>."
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
