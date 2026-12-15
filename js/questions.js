/**
 * ============================================================================
 *  DATA STRUCTURES (JAVA) — OFFICIAL 30-QUESTION EXAMINATION BANK (UP TO SET)
 *  Al-Azhar University — Faculty of Computers & Artificial Intelligence
 *  Prepared & Supervised by: Eng. Mohamed Shosha
 * ============================================================================
 *  Total: 30 Curated Questions | 60 Marks | 90 Minutes | 6 Chapters (Ch 1–6)
 *  Strict Curriculum Adherence: Arrays, ArrayList, Linked Lists, Stack, Queue, Set
 */

window.EXAM_CHAPTERS = [
  {
    "id": 1,
    "code": "Ch 1",
    "shortTitle": "Arrays & Foundations",
    "title": "Arrays & Data Structures Foundations",
    "pages": "DS Book Ch 1 · Practical Exam Sec A · Midterm Q1–Q3",
    "color": "#2563eb",
    "studyTip": "Review static contiguous memory, O(1) direct indexing a[i], valid bounds (0 to length-1), Arrays.toString(), and array resizing via copying."
  },
  {
    "id": 2,
    "code": "Ch 2",
    "shortTitle": "Java ArrayList",
    "title": "Java ArrayList & Dynamic Lists",
    "pages": "ArrayList Lecture (pp. 1–19) · Practical Exam Sec B",
    "color": "#7c3aed",
    "studyTip": "Master size() vs initial capacity, wrapper classes & autoboxing, Arrays.asList() immutability, add(i,x) vs set(i,x), remove(index) vs remove(Integer.valueOf(x)), removeAll/retainAll, and sorting."
  },
  {
    "id": 3,
    "code": "Ch 3",
    "shortTitle": "Linked Lists",
    "title": "Singly & Doubly Linked Lists",
    "pages": "Linked List Lab (pp. 1–23) · Practical Exam Sec C & D",
    "color": "#0891b2",
    "studyTip": "Trace head/tail pointer updates carefully: O(1) append with tail, O(n) tail deletion in SinglyLinkedList, avoiding NullPointerException on single-node delete or empty list."
  },
  {
    "id": 4,
    "code": "Ch 4",
    "shortTitle": "Stack (LIFO)",
    "title": "Stack Data Structure (LIFO)",
    "pages": "Stack Lecture (pp. 1–9) · Midterm Exam & Revision",
    "color": "#ea580c",
    "studyTip": "Review LIFO behavior, ArrayStack empty top = -1, full check top == capacity - 1, push/pop/peek O(1), and applications like undo, string reversal, and balanced brackets."
  },
  {
    "id": 5,
    "code": "Ch 5",
    "shortTitle": "Queue & Circular Queue",
    "title": "Queue, Circular Queue & LinkedQueue",
    "pages": "Queue Lectures · Post-Midterm Comprehensive Task",
    "color": "#0d9488",
    "studyTip": "Focus on FIFO order, Linear Queue False Overflow, Circular Queue modulo (rear+1)%cap & (front+1)%cap, LinkedQueue dangling rear bug, and offer/poll/peek vs add/remove/element."
  },
  {
    "id": 6,
    "code": "Ch 6",
    "shortTitle": "Set in Java",
    "title": "Set in Java (HashSet, LinkedHashSet & TreeSet)",
    "pages": "Set in Java Lecture (pp. 1–14) · Collections Cheatsheet",
    "color": "#059669",
    "studyTip": "Distinguish HashSet (O(1), unordered, 1 null), LinkedHashSet (O(1), insertion order, 1 null), and TreeSet (O(log n), sorted, NO null -> NPE), plus hashCode/equals & retainAll/removeAll."
  }
];

window.EXAM_QUESTIONS = [
  {
    "id": 1,
    "chapter": 1,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Easy",
    "source": "Practical Exam A1 & A2 — Static Array Operations",
    "question": "What is the exact console output of the following Java array snippet?",
    "code": "int[] a = {10, 50, 60, 15};\na[2] = a[1] + a[3];\nSystem.out.println(Arrays.toString(a));\nSystem.out.println(a.length);",
    "options": [
      "[10, 50, 65, 15] and 3",
      "[10, 50, 75, 15] and 4",
      "[10, 65, 60, 15] and 3",
      "[10, 50, 65, 15] and 4"
    ],
    "answer": 3,
    "explanation": "<code>a[1]</code> is <code>50</code> and <code>a[3]</code> is <code>15</code>, so <code>a[2] = 50 + 15 = 65</code>.<br><code>Arrays.toString(a)</code> prints <code>[10, 50, 65, 15]</code> and <code>a.length</code> is <code>4</code>."
  },
  {
    "id": 2,
    "chapter": 1,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Midterm Q3.1 & Practical Exam A5 — Array Boundary Bug",
    "question": "Examine the Java loop below. What happens when this code runs?",
    "code": "int[] arr = {4, 9, 2, 7};\nint sum = 0;\nfor (int i = 0; i <= arr.length; i++) {\n    sum += arr[i];\n}\nSystem.out.println(sum);",
    "options": [
      "It throws ArrayIndexOutOfBoundsException when i reaches 4",
      "It prints 26 because index 4 wraps around to index 0",
      "It prints 22 cleanly",
      "It causes a compilation error because length requires parentheses"
    ],
    "answer": 0,
    "explanation": "Valid indexes for an array of length <code>4</code> are <code>0, 1, 2, 3</code>.<br>Because the condition is <code>i <= arr.length</code> instead of <code>i < arr.length</code>, accessing <code>arr[4]</code> throws <code>ArrayIndexOutOfBoundsException</code>."
  },
  {
    "id": 3,
    "chapter": 1,
    "type": "input",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Midterm Exam Q2.1 — Array Modification Trace",
    "question": "Trace the Java code below and enter the final integer value of <code>accumulator</code>:",
    "code": "int[] data = {4, 12, 7, 18, 5};\nint accumulator = 0;\nfor (int i = 0; i < data.length; i++) {\n    if (data[i] % 2 == 0) {\n        data[i] /= 2;\n        accumulator += data[i];\n    } else {\n        data[i] += 3;\n    }\n}",
    "placeholder": "Enter integer value",
    "acceptedAnswers": [
      "17"
    ],
    "displayAnswer": "17 (Final array: [2, 6, 10, 9, 8])",
    "explanation": "Even elements are halved and added: <code>4/2 = 2</code>, <code>12/2 = 6</code>, <code>18/2 = 9</code>.<br>Odd elements (<code>7, 5</code>) become <code>10, 8</code> without changing <code>accumulator</code>.<br>Total <code>accumulator = 2 + 6 + 9 = 17</code>."
  },
  {
    "id": 4,
    "chapter": 1,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Practical Exam A6 — Manual Array Resizing by Copying",
    "question": "A full array <code>int[] a = {1, 2, 3};</code> needs to store one additional value <code>4</code>. Which code sequence correctly creates a bigger array and appends <code>4</code>?",
    "options": [
      "a[3] = 4; a.length = 4;",
      "int[] bigger = new int[a.length + 1]; copy a[i] → bigger[i]; bigger[a.length] = 4; a = bigger;",
      "int[] bigger = a; bigger[3] = 4;",
      "a.add(4);"
    ],
    "answer": 1,
    "explanation": "Plain Java arrays cannot resize in place and <code>a.length</code> is <code>final</code>.<br>You allocate <code>new int[a.length + 1]</code>, copy indices <code>0..a.length-1</code>, place <code>4</code> at index <code>a.length</code>, and reassign <code>a = bigger</code>."
  },
  {
    "id": 5,
    "chapter": 2,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Easy",
    "source": "ArrayList Lecture p. 3 & Practical Exam B1 — Size vs Capacity",
    "question": "Consider the Java snippet below. What are the two printed values of <code>a.size()</code>?",
    "code": "ArrayList<Integer> a = new ArrayList<>(50);\nSystem.out.println(a.size());\na.add(5); a.add(7); a.add(9);\nSystem.out.println(a.size());",
    "options": [
      "50 then 53",
      "0 then 50",
      "50 then 3",
      "0 then 3"
    ],
    "answer": 3,
    "explanation": "The argument <code>50</code> sets the internal <strong>initial capacity</strong>, NOT the number of stored elements.<br><code>size()</code> counts elements actually added, so it prints <code>0</code> first, then <code>3</code>."
  },
  {
    "id": 6,
    "chapter": 2,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "ArrayList Lecture p. 4 & Practical Exam B2 — Arrays.asList()",
    "question": "What happens when the following Java code executes?",
    "code": "List<String> fruits = Arrays.asList(\"Apple\", \"Banana\", \"Orange\");\nfruits.set(0, \"Kiwi\");\nfruits.add(\"Mango\");",
    "options": [
      "Both lines succeed and fruits becomes [Kiwi, Banana, Orange, Mango]",
      "fruits.set(0, \"Kiwi\") throws an exception because Arrays.asList is completely read-only",
      "set() succeeds, but fruits.add(\"Mango\") throws UnsupportedOperationException because Arrays.asList returns a fixed-size list",
      "Compilation error because List cannot hold Strings"
    ],
    "answer": 2,
    "explanation": "<code>Arrays.asList(...)</code> returns a <strong>fixed-size</strong> list backed by an array: <code>set()</code> is allowed, but structural modifications like <code>add()</code> or <code>remove()</code> throw <code>UnsupportedOperationException</code>.<br>Wrap it in <code>new ArrayList<>(Arrays.asList(...))</code> to make it resizable."
  },
  {
    "id": 7,
    "chapter": 2,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "ArrayList Lecture p. 9 & Practical Exam B6/B10 — remove(index) vs remove(Object)",
    "question": "Trace the two <code>remove()</code> calls on this <code>ArrayList&lt;Integer&gt;</code>. What is the final list printed?",
    "code": "ArrayList<Integer> n = new ArrayList<>(Arrays.asList(10, 20, 30, 10, 40));\nn.remove(1);\nn.remove(Integer.valueOf(10));\nSystem.out.println(n);",
    "options": [
      "[20, 30, 40]",
      "[10, 30, 40]",
      "[30, 10, 40]",
      "[20, 30, 10, 40]"
    ],
    "answer": 2,
    "explanation": "<code>n.remove(1)</code> removes by <strong>index 1</strong> (value <code>20</code>) → <code>[10, 30, 10, 40]</code>.<br><code>n.remove(Integer.valueOf(10))</code> removes the <strong>first matching value</strong> <code>10</code> (at index 0) → <code>[30, 10, 40]</code>."
  },
  {
    "id": 8,
    "chapter": 2,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "ArrayList Lecture p. 11–12 & Practical Exam B8 — Sorting ArrayList",
    "question": "What is printed at lines (1) and (2) in the sorting code below?",
    "code": "ArrayList<Integer> s = new ArrayList<>(Arrays.asList(25, 5, 15, 35));\nCollections.sort(s);\ns.add(1, 30);\ns.sort(Comparator.reverseOrder());\nSystem.out.println(s);        // (1)\nSystem.out.println(s.get(2)); // (2)",
    "options": [
      "(1) [35, 30, 25, 15, 5] ; (2) 25",
      "(1) [5, 15, 25, 30, 35] ; (2) 25",
      "(1) [35, 30, 25, 15, 5] ; (2) 30",
      "(1) [35, 25, 15, 30, 5] ; (2) 15"
    ],
    "answer": 0,
    "explanation": "<code>Collections.sort(s)</code> → <code>[5, 15, 25, 35]</code>.<br><code>s.add(1, 30)</code> → <code>[5, 30, 15, 25, 35]</code>.<br><code>s.sort(Comparator.reverseOrder())</code> sorts descending → <code>[35, 30, 25, 15, 5]</code>, and index <code>2</code> is <code>25</code>."
  },
  {
    "id": 9,
    "chapter": 2,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "ArrayList Lecture p. 13 & Midterm Q2.2 — ArrayList Combined Trace",
    "question": "Trace the <code>ArrayList</code> operations below. What is the exact final list printed?",
    "code": "ArrayList<Integer> numbers = new ArrayList<>();\nnumbers.add(10);\nnumbers.add(20);\nnumbers.add(30);\nnumbers.add(1, 15);\nnumbers.set(2, 25);\nnumbers.remove(1);\nnumbers.remove(Integer.valueOf(30));\nSystem.out.println(numbers);",
    "options": [
      "[15, 25]",
      "[10, 15, 25]",
      "[10, 20, 25]",
      "[10, 25]"
    ],
    "answer": 3,
    "explanation": "After adds: <code>[10, 20, 30]</code> → <code>add(1,15)</code> → <code>[10, 15, 20, 30]</code>.<br><code>set(2,25)</code> → <code>[10, 15, 25, 30]</code>.<br><code>remove(1)</code> removes index 1 (<code>15</code>) → <code>[10, 25, 30]</code>.<br><code>remove(Integer.valueOf(30))</code> removes value <code>30</code> → <strong><code>[10, 25]</code></strong>."
  },
  {
    "id": 10,
    "chapter": 2,
    "type": "input",
    "marks": 2,
    "difficulty": "Hard",
    "source": "Practical Exam B9 — Tracing a Growing ArrayList",
    "question": "Trace the loop below carefully (notice <code>v.size()</code> grows when <code>v.add(...)</code> runs!). Enter the final integer value of <code>v.size()</code> when the loop terminates:",
    "code": "ArrayList<Integer> v = new ArrayList<>(Arrays.asList(3, 6, 9, 12));\nfor (int i = 0; i < v.size(); i++) {\n    if (v.get(i) > 6) {\n        v.set(i, v.get(i) - 6);\n    } else {\n        v.add(v.get(i) * 2);\n    }\n}",
    "placeholder": "Enter final v.size()",
    "acceptedAnswers": [
      "7"
    ],
    "displayAnswer": "7 (Final list: [3, 6, 3, 6, 6, 6, 6])",
    "explanation": "Start: <code>[3, 6, 9, 12]</code> (size 4).<br>i=0 (3≤6): add 6 → <code>[3, 6, 9, 12, 6]</code>.<br>i=1 (6≤6): add 12 → <code>[3, 6, 9, 12, 6, 12]</code>.<br>i=2 (9>6): set to 3.<br>i=3 (12>6): set to 6.<br>i=4 (6≤6): add 12 → size 7: <code>[3, 6, 3, 6, 6, 12, 12]</code>.<br>i=5 (12>6): set to 6.<br>i=6 (12>6): set to 6 → loop ends with <strong><code>v.size() = 7</code></strong>!"
  },
  {
    "id": 11,
    "chapter": 3,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Midterm Q1.1(2) & Linked List Lab — Singly Linked List Tail Complexity",
    "question": "In a <strong>Singly Linked List</strong> that maintains both <code>head</code> and <code>tail</code> pointers, what are the time complexities of <code>add(x)</code> at the tail vs. <code>delete(tail)</code>?",
    "options": [
      "add at tail: O(n) ; delete tail: O(n)",
      "add at tail: O(1) ; delete tail: O(1)",
      "add at tail: O(n) ; delete tail: O(1)",
      "add at tail: O(1) ; delete tail: O(n)"
    ],
    "answer": 3,
    "explanation": "<strong>add at tail = O(1):</strong> <code>tail.next = newNode; tail = newNode;</code> needs no traversal.<br><strong>delete tail = O(n):</strong> because nodes have no <code>prev</code> pointer, we must walk from <code>head</code> to find the node right before <code>tail</code>."
  },
  {
    "id": 12,
    "chapter": 3,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Practical Exam C4 & C8 — Tracing SinglyLinkedList delete & add",
    "question": "Start with an empty <code>SinglyLinkedList</code> and run the operations below. What does the final <code>list.display()</code> print, and what node does <code>tail</code> refer to?",
    "code": "list.add(10);\nlist.add(20);\nlist.add(30);\nlist.add(40);\nlist.delete(20);\nlist.delete(40);\nlist.add(50);\nlist.delete(10);\nlist.display();",
    "options": [
      "Output: 30 -> 50 -> null ; tail refers to 40",
      "Output: 30 -> 40 -> 50 -> null ; tail refers to 50",
      "Output: 20 -> 30 -> 50 -> null ; tail refers to 50",
      "Output: 30 -> 50 -> null ; tail refers to 50"
    ],
    "answer": 3,
    "explanation": "Start: <code>10 -> 20 -> 30 -> 40 -> null</code>.<br><code>delete(20)</code> → <code>10 -> 30 -> 40</code>.<br><code>delete(40)</code> → <code>10 -> 30</code> (<code>tail</code> moves back to <code>30</code>).<br><code>add(50)</code> → <code>10 -> 30 -> 50</code> (<code>tail = 50</code>).<br><code>delete(10)</code> → <strong><code>30 -> 50 -> null</code></strong>, with <code>tail = 50</code>."
  },
  {
    "id": 13,
    "chapter": 3,
    "type": "input",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Practical Exam D4(b) — Linked List Traversal Steps",
    "question": "A Singly Linked List holds 1,000 nodes with <code>head</code> pointing to the 1st node. Starting at <code>head</code>, how many <code>next</code> link hops are required to reach the <strong>500th</strong> node?",
    "placeholder": "Enter exact integer",
    "acceptedAnswers": [
      "499"
    ],
    "displayAnswer": "499 hops (O(n) sequential traversal)",
    "explanation": "<code>head</code> is already the 1st node (0 hops).<br>To reach the 2nd node takes 1 hop, 3rd takes 2 hops, ..., so the 500th node takes <code>500 - 1 = 499</code> hops."
  },
  {
    "id": 14,
    "chapter": 3,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Midterm Q2.3 — Doubly Linked List Forward & Backward Output",
    "question": "A <code>DoublyLinkedList</code> executes <code>add(10), add(20), add(30), add(40), delete(20), delete(10)</code>. What do <code>displayForward()</code> and <code>displayBackward()</code> print?",
    "options": [
      "Forward: 30 <-> 40 <-> null ; Backward: 40 <-> 30 <-> null",
      "Forward: 20 <-> 30 <-> 40 <-> null ; Backward: 40 <-> 30 <-> 20 <-> null",
      "Forward: 40 <-> 30 <-> null ; Backward: 30 <-> 40 <-> null",
      "Forward: 10 <-> 30 <-> 40 <-> null ; Backward: 40 <-> 30 <-> 10 <-> null"
    ],
    "answer": 0,
    "explanation": "Start: <code>10 <-> 20 <-> 30 <-> 40</code>.<br>Delete <code>20</code> (middle) → <code>10 <-> 30 <-> 40</code>.<br>Delete <code>10</code> (head) → <code>30 <-> 40</code> (<code>head=30, tail=40</code>).<br>Forward prints <code>30 <-> 40</code>; Backward (from <code>tail</code> via <code>prev</code>) prints <code>40 <-> 30</code>."
  },
  {
    "id": 15,
    "chapter": 3,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Hard",
    "source": "Practical Exam C9(b) — Missing return in delete() Head Block",
    "question": "In <code>SinglyLinkedList.delete(int item)</code>, suppose the <code>return;</code> inside the <strong>Delete Head</strong> block is accidentally deleted. On the list <code>10 -> 20 -> 10 -> null</code>, what does <code>list.delete(10); list.display();</code> print?",
    "options": [
      "10 -> 20 -> 10 -> null (nothing changes)",
      "20 -> 10 -> null (only head is deleted)",
      "20 -> null (it deletes BOTH occurrences of 10!)",
      "Throws NullPointerException"
    ],
    "answer": 2,
    "explanation": "First, the head block removes the leading <code>10</code>, updating <code>head</code> to <code>20</code> (list becomes <code>20 -> 10 -> null</code>).<br>Without <code>return;</code>, execution falls through to the middle/tail loop, which finds and deletes the second <code>10</code> too → <strong><code>20 -> null</code></strong>!"
  },
  {
    "id": 16,
    "chapter": 4,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Easy",
    "source": "Stack Lecture & Midterm Q1.1(4) — ArrayStack Empty & Full Indicators",
    "question": "In a standard 0-based array-based Stack (<code>ArrayStack</code>) of capacity <code>N</code>, what is the initial value of <code>top</code> when empty, and what condition checks if the stack is full?",
    "options": [
      "Empty: top == -1 ; Full: top == N - 1",
      "Empty: top == 0 ; Full: top == N",
      "Empty: top == -1 ; Full: top == N",
      "Empty: top == null ; Full: top == N - 1"
    ],
    "answer": 0,
    "explanation": "When empty, <code>top = -1</code> so the first <code>push()</code> increments <code>top</code> to <code>0</code>.<br>Since valid array indexes run from <code>0</code> to <code>N - 1</code>, the stack is full when <code>top == N - 1</code>."
  },
  {
    "id": 17,
    "chapter": 4,
    "type": "input",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Midterm Q2.4 — ArrayStack Execution Trace",
    "question": "An empty <code>ArrayStack</code> (capacity 4) executes: <code>push(5)</code>, <code>push(12)</code>, <code>push(18)</code>, <code>peek()</code>, <code>pop()</code>, <code>push(25)</code>, <code>pop()</code>. After all 7 operations complete, what integer value is currently at the <strong>top</strong> of the stack?",
    "placeholder": "Enter top integer value",
    "acceptedAnswers": [
      "12"
    ],
    "displayAnswer": "12 (Stack contents bottom→top: [5, 12], top index = 1)",
    "explanation": "Push 5, 12, 18 → <code>[5, 12, 18]</code>.<br><code>peek()</code> returns 18 (stack unchanged).<br><code>pop()</code> removes 18 → <code>[5, 12]</code>.<br><code>push(25)</code> → <code>[5, 12, 25]</code>.<br><code>pop()</code> removes 25 → <code>[5, 12]</code>; top element is <strong>12</strong>."
  },
  {
    "id": 18,
    "chapter": 4,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Stack Lecture — Balanced Brackets Trace",
    "question": "Using a Stack to validate balanced brackets on the string <code>\"{[()]}\"</code>, what is the maximum number of opening brackets simultaneously inside the stack, and is the string balanced?",
    "options": [
      "Max size = 6 ; Result: Balanced",
      "Max size = 3 ({, [, () ; Result: Balanced (stack empty at end)",
      "Max size = 2 ; Result: Not Balanced",
      "Max size = 3 ; Result: Not Balanced"
    ],
    "answer": 1,
    "explanation": "Push <code>'{'</code> (size 1), push <code>'['</code> (size 2), push <code>'('</code> (size 3 = max!).<br>Then <code>')'</code> pops <code>'('</code>, <code>']'</code> pops <code>'['</code>, <code>'}'</code> pops <code>'{'</code> → stack ends empty ⇒ <strong>Balanced</strong>."
  },
  {
    "id": 19,
    "chapter": 4,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Stack Lecture — String Reversal Using a Stack",
    "question": "Every character of the string <code>\"AZHAR\"</code> is pushed one by one onto an initially empty <code>Stack&lt;Character&gt;</code>, then popped until empty and printed. What is the exact output?",
    "options": [
      "AHZAR",
      "AZHAR",
      "RHAZA",
      "RAHZA"
    ],
    "answer": 3,
    "explanation": "Pushed in order: <code>A, Z, H, A, R</code> (top = <code>R</code>).<br>Popped in LIFO order: <code>R, A, H, Z, A</code> → <strong><code>RAHZA</code></strong>."
  },
  {
    "id": 20,
    "chapter": 5,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Post-Midterm Task Q1.2 & Q3.1 — Circular Queue False Overflow & Modulo",
    "question": "In a linear array queue of capacity <code>N</code>, <strong>False Overflow</strong> happens when <code>rear == N - 1</code> even though front slots were freed by <code>dequeue()</code>. Which formulas in a <strong>Circular Queue</strong> solve this?",
    "options": [
      "rear = rear % (capacity + 1) ; front = front % (capacity + 1)",
      "rear = (rear + 1) % capacity ; front = (front + 1) % capacity",
      "rear = (rear - 1) % capacity ; front = (front + 1) / capacity",
      "rear = rear + capacity ; front = 0"
    ],
    "answer": 1,
    "explanation": "The modulo wrap-around <code>(rear + 1) % capacity</code> and <code>(front + 1) % capacity</code> lets both pointers wrap cleanly from index <code>capacity - 1</code> back to index <code>0</code> in O(1) time."
  },
  {
    "id": 21,
    "chapter": 5,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Post-Midterm Task Q2.2 — Interleaving Stack & Queue Output Trace",
    "question": "Trace the Stack + Queue interaction below. What exact sequence of numbers is printed on the final line?",
    "code": "Queue<Integer> q = new LinkedList<>();\nStack<Integer> s = new Stack<>();\nfor (int i = 1; i <= 5; i++) q.offer(i * 10); // 10,20,30,40,50\nfor (int i = 0; i < 3; i++)  s.push(q.poll());\nwhile (!s.isEmpty())         q.offer(s.pop());\nwhile (!q.isEmpty()) System.out.print(q.poll() + \" \");",
    "options": [
      "10 20 30 40 50",
      "30 20 10 40 50",
      "40 50 30 20 10",
      "50 40 30 20 10"
    ],
    "answer": 2,
    "explanation": "Initial queue: <code>[10, 20, 30, 40, 50]</code>.<br>Transfer 3 items to stack: <code>q = [40, 50]</code>, <code>s = [10, 20, 30]</code> (top = 30).<br>Pop stack back to rear of queue: adds <code>30, 20, 10</code> → <code>q = [40, 50, 30, 20, 10]</code>!"
  },
  {
    "id": 22,
    "chapter": 5,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Post-Midterm Task Q3.3 — LinkedQueue enqueue() Broken Pointer Order",
    "question": "Look at the buggy <code>else</code> block inside <code>LinkedQueue.enqueue(int item)</code>. What does it do wrong, and what is the correct 2-line order?",
    "code": "Node newNode = new Node(item);\nif (isEmpty()) {\n    front = rear = newNode;\n} else {\n    rear = newNode;      // BUG!\n    rear.next = newNode; // BUG!\n}",
    "options": [
      "It reverses the queue from FIFO to LIFO ; Fix: front.next = newNode; front = newNode;",
      "It loses the link from the old rear and makes newNode point to itself (self-cycle) ; Fix: rear.next = newNode; rear = newNode;",
      "It deletes the front node ; Fix: newNode.next = front; rear = newNode;",
      "No bug; assigning rear before rear.next works identically"
    ],
    "answer": 1,
    "explanation": "Setting <code>rear = newNode</code> first disconnects the previous chain, and <code>rear.next = newNode</code> creates an infinite self-loop!<br>Always link first, then advance: <code>rear.next = newNode; rear = newNode;</code>."
  },
  {
    "id": 23,
    "chapter": 5,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Post-Midterm Task Q1.3 — Circular ArrayQueue vs LinkedQueue Comparison",
    "question": "Which comparison between a <strong>Circular ArrayQueue</strong> and a <strong>LinkedQueue</strong> is completely accurate?",
    "options": [
      "ArrayQueue: dynamic capacity, no modulo needed ; LinkedQueue: fixed capacity, O(n) enqueue",
      "ArrayQueue: fixed capacity, needs isFull() & modulo %, better cache locality ; LinkedQueue: dynamic capacity, no isFull(), extra pointer memory per node",
      "ArrayQueue: O(n) dequeue ; LinkedQueue: O(n) enqueue",
      "Both require modulo % arithmetic and an isFull() check"
    ],
    "answer": 1,
    "explanation": "Both achieve <strong>O(1)</strong> enqueue and dequeue.<br><code>ArrayQueue</code> uses contiguous fixed memory (better CPU cache locality, needs <code>isFull()</code> and <code>%</code>).<br><code>LinkedQueue</code> grows dynamically node-by-node (extra <code>next</code> reference overhead, no fixed capacity)."
  },
  {
    "id": 24,
    "chapter": 5,
    "type": "input",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Post-Midterm Task Q2.1 — Circular Queue Final count & front Element",
    "question": "A Circular Queue (capacity 5) starts empty and runs: <code>enqueue(10), enqueue(20), enqueue(30), dequeue(), dequeue(), enqueue(40), enqueue(50), enqueue(60), dequeue()</code>. What integer value is now at the <strong>front</strong> of the queue?",
    "placeholder": "Enter front integer value",
    "acceptedAnswers": [
      "40"
    ],
    "displayAnswer": "40 (Remaining queue front→rear: [40, 50, 60], count = 3)",
    "explanation": "After enqueuing 10, 20, 30 and dequeuing twice (removing 10 and 20), queue is <code>[30]</code>.<br>Enqueuing 40, 50, 60 gives <code>[30, 40, 50, 60]</code>.<br>The final <code>dequeue()</code> removes <code>30</code>, leaving <strong><code>40</code></strong> at the front!"
  },
  {
    "id": 25,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Easy",
    "source": "Set in Java Lecture pp. 1–2 — Set vs ArrayList vs Map",
    "question": "Which statement accurately compares <code>Set</code>, <code>ArrayList</code>, and <code>Map</code> in the Java Collections Framework?",
    "options": [
      "ArrayList allows duplicates & index access get(i) ; Set forbids duplicates & has no get(i) ; Map stores Key→Value pairs with unique keys",
      "Set allows duplicates and supports get(0) ; Map inherits directly from the Collection interface",
      "ArrayList forbids duplicates ; Set always sorts elements alphabetically",
      "Set and Map are concrete classes that can be instantiated with new Set<>()"
    ],
    "answer": 0,
    "explanation": "<code>List</code> (e.g., <code>ArrayList</code>) is indexed and permits duplicates.<br><code>Set</code> stores distinct values only with no positional <code>get(i)</code>.<br><code>Map</code> is an independent root interface storing unique <code>Key → Value</code> pairs."
  },
  {
    "id": 26,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Set in Java Lecture pp. 8–12 — Null Handling Across HashSet, LinkedHashSet & TreeSet",
    "question": "How do <code>HashSet</code>, <code>LinkedHashSet</code>, and <code>TreeSet</code> handle adding <code>null</code>?",
    "options": [
      "All three Set implementations permit exactly one null element",
      "HashSet: permits 1 null ; LinkedHashSet: permits 1 null ; TreeSet: forbids null (throws NullPointerException)",
      "HashSet forbids null ; TreeSet permits one null at the beginning",
      "HashSet permits unlimited null values ; LinkedHashSet forbids null"
    ],
    "answer": 1,
    "explanation": "<code>HashSet</code> and <code>LinkedHashSet</code> treat <code>null</code>'s hash code as <code>0</code> (Bucket 0) and allow at most <strong>one</strong> <code>null</code>.<br><code>TreeSet</code> must compare elements to keep them sorted, so adding <code>null</code> throws <strong><code>NullPointerException</code></strong>!"
  },
  {
    "id": 27,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Easy",
    "source": "Set in Java Lecture p. 10 — LinkedHashSet Output Trace",
    "question": "What is the exact printed output of this <code>LinkedHashSet</code> snippet?",
    "code": "Set<String> names = new LinkedHashSet<>();\nnames.add(\"Sara\");\nnames.add(\"Ali\");\nnames.add(\"Sara\");\nnames.add(\"Omar\");\nnames.add(\"Lina\");\nSystem.out.println(names);",
    "options": [
      "[Ali, Sara, Omar, Lina]",
      "[Ali, Lina, Omar, Sara]",
      "[Sara, Ali, Sara, Omar, Lina]",
      "[Sara, Ali, Omar, Lina]"
    ],
    "answer": 3,
    "explanation": "<code>LinkedHashSet</code> ignores the duplicate <code>\"Sara\"</code> and preserves the exact first-insertion order: <strong><code>[Sara, Ali, Omar, Lina]</code></strong>."
  },
  {
    "id": 28,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Set in Java Lecture pp. 13–14 — Set Implementations Big-O & Golden Rule",
    "question": "Which summary correctly states the average time complexities and Golden Rule for Java's three <code>Set</code> classes?",
    "options": [
      "HashSet: O(1), sorted ; LinkedHashSet: O(log n), insertion order ; TreeSet: O(n), reverse order",
      "HashSet: O(log n), no order ; LinkedHashSet: O(n), insertion order ; TreeSet: O(1), sorted order",
      "HashSet: O(1), no order ; LinkedHashSet: O(1), insertion order ; TreeSet: O(log n), sorted order",
      "All three run in O(1) time for add, remove, and contains"
    ],
    "answer": 2,
    "explanation": "<strong>HashSet:</strong> O(1), fastest & least memory, no order.<br><strong>LinkedHashSet:</strong> O(1), remembers insertion order (tiny extra memory for links).<br><strong>TreeSet:</strong> O(log n), compares elements to keep them sorted."
  },
  {
    "id": 29,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Hard",
    "source": "Set in Java Lecture p. 3 & p. 12 — Custom Objects in HashSet vs TreeSet",
    "question": "A developer stores custom <code>Student</code> objects inside a <code>HashSet&lt;Student&gt;</code> without overriding <code>hashCode()</code> and <code>equals()</code>, and inside a <code>TreeSet&lt;Student&gt;</code> without implementing <code>Comparable</code> (or passing a <code>Comparator</code>). What happens?",
    "options": [
      "HashSet throws ClassCastException ; TreeSet ignores duplicates automatically",
      "Both work automatically by comparing all fields",
      "HashSet fails to detect logical duplicates (uses memory address equality) ; TreeSet throws ClassCastException at runtime",
      "Java refuses to compile both lines"
    ],
    "answer": 2,
    "explanation": "Without overriding <code>hashCode()</code> and <code>equals()</code>, <code>HashSet</code> falls back to <code>Object</code> reference identity, so two distinct <code>new Student(101)</code> objects are treated as different.<br><code>TreeSet</code> requires ordering, so storing a non-<code>Comparable</code> object without a <code>Comparator</code> throws <strong><code>ClassCastException</code></strong>."
  },
  {
    "id": 30,
    "chapter": 6,
    "type": "mcq",
    "marks": 2,
    "difficulty": "Medium",
    "source": "Set in Java Lecture p. 14 & Collections Cheatsheet — Choosing the Right Set",
    "question": "You are building a web feature that stores a user's <strong>recent search queries</strong>: duplicate searches must be ignored, lookups must be O(1), and queries must display in the <strong>exact order the user typed them</strong>. Which Java class is the ideal choice?",
    "options": [
      "LinkedHashSet",
      "HashSet",
      "TreeSet",
      "ArrayList"
    ],
    "answer": 0,
    "explanation": "<code>HashSet</code> loses insertion order; <code>TreeSet</code> sorts alphabetically in O(log n); <code>ArrayList</code> allows duplicates and has O(n) lookup.<br><strong><code>LinkedHashSet</code></strong> forbids duplicates, runs in O(1), and preserves exact insertion order!"
  }
];
