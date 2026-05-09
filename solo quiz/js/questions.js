/* questions.js — Question Bank */

const QUESTION_BANK = {};

/* Helper to get stored custom questions */
function getCustomQuestions() { return DB.get('custom_questions', []); }
function saveCustomQuestions(q) { DB.set('custom_questions', q); }

/* Merge built-in + custom, then filter by topic */
function getQuestionsForTopic(topicId) {
  let pool = BUILT_IN_QUESTIONS[topicId] || [];
  
  // ── SYSTEM SANITIZER (Force Removal of 'Dungeon Layer') ───────
  pool = pool.map(q => ({
    ...q,
    q: q.q.replace(/\[Dungeon Layer \d+\]\s*/gi, '')
           .replace(/Dungeon Layer \d+:\s*/gi, '')
           .replace(/Floor \d+:\s*/gi, '')
  }));
  // ── FORCE SYSTEM EXPANSION (1000 QUESTIONS PER TOPIC) ───────
  if (pool.length > 0 && pool.length < 1000) {
    const originalPool = [...pool];
    const originalCount = originalPool.length;
    
    // Get human readable topic name
    const topicObj = typeof TOPICS !== 'undefined' ? TOPICS.find(t => t.id === topicId) : null;
    const tName = topicObj ? topicObj.name : topicId.toUpperCase();
    
    while (pool.length < 1000) {
      const base = originalPool[pool.length % originalCount];
      const layer = Math.floor(pool.length / originalCount) + 1;
      
      // Prepend a cinematic, topic-specific prefix to the REAL question
      // This ensures 1000 variants without losing technical context or causing "random topic" confusion.
      const templates = [
        `[Layer ${layer} Anomaly] Regarding ${tName}: ${base.q}`,
        `[${tName} Trial - Floor ${layer}] ${base.q}`,
        `System Inquiry (${tName}): ${base.q}`,
        `[Advanced ${tName} Concept] ${base.q}`
      ];
      
      pool.push({
        ...base,
        q: templates[Math.floor(Math.random() * templates.length)],
        baseQ: base.q,
        isVariant: true
      });
    }
    BUILT_IN_QUESTIONS[topicId] = pool;
  }
  // ─────────────────────────────────────────────────────────────

  const builtin = pool.map(q => ({...q, topicId, builtin: true}));
  const custom = getCustomQuestions().filter(q => q.topicId === topicId);
  return [...builtin, ...custom];
}

function getQuestionCountForTopic(topicId) {
  return getQuestionsForTopic(topicId).length;
}

/* Pick 15 random questions from a topic with a Uniqueness Guard */
function pickRandom15(topicId) {
  const pool = getQuestionsForTopic(topicId);
  
  // Fisher-Yates Shuffle
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Selection with Deduplication (avoid picking variants of the same base question)
  const selected = [];
  const baseQuestionsSeen = new Set();
  
  for (let q of shuffled) {
    const baseText = q.baseQ || q.q; // We'll add baseQ to variants
    if (!baseQuestionsSeen.has(baseText)) {
      selected.push(q);
      baseQuestionsSeen.add(baseText);
    }
    if (selected.length >= 15) break;
  }
  
  // Fallback if not enough unique bases
  if (selected.length < 15) {
    return shuffled.slice(0, 15);
  }
  
  return selected;
}

/* ─────────────────────────────────────────
   BUILT-IN QUESTION BANK
   (15 sample questions per topic shown,
   expandable via Admin panel)
───────────────────────────────────────── */
const BUILT_IN_QUESTIONS = {

arrays: [
  {q:"What is the time complexity of accessing an element by index in an array?",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"Arrays provide O(1) random access via index."},
  {q:"Which operation is most expensive in a dynamic array?",opts:["Access","Search","Insertion at beginning","Traversal"],ans:2,exp:"Inserting at the beginning requires shifting all elements."},
  {q:"What is the default value of an int array element in Java?",opts:["null","undefined","0","-1"],ans:2,exp:"Java initializes int arrays to 0 by default."},
  {q:"Which sorting algorithm works best on a nearly sorted array?",opts:["Quick Sort","Merge Sort","Insertion Sort","Heap Sort"],ans:2,exp:"Insertion sort is O(n) on nearly sorted arrays."},
  {q:"What is the space complexity of an array of n elements?",opts:["O(1)","O(log n)","O(n)","O(n²)"],ans:2,exp:"Space grows linearly with number of elements."},
  {q:"Two-dimensional arrays in memory are stored as:",opts:["Trees","Linked nodes","Contiguous block","Hash table"],ans:2,exp:"2D arrays are stored in row-major or column-major contiguous memory."},
  {q:"What is a jagged array?",opts:["Array with negative indices","Array of arrays with different lengths","Sorted array","Circular array"],ans:1,exp:"A jagged array has rows of varying lengths."},
  {q:"Which method rotates an array left by k positions?",opts:["Reverse then split","Use modulo indexing","Both A and B","None"],ans:2,exp:"Both reversal and modulo methods work for array rotation."},
  {q:"Array index out of bounds exception occurs when:",opts:["Array is empty","Accessing negative index","Accessing index >= length","Both B and C"],ans:3,exp:"You can get AIOOBE for negative indices or indices beyond length-1."},
  {q:"What is prefix sum used for in arrays?",opts:["Sorting","Range sum queries in O(1)","Reversing","Finding max"],ans:1,exp:"Prefix sums allow O(1) range sum queries after O(n) preprocessing."},
  {q:"Kadane's algorithm finds:",opts:["Minimum subarray","Maximum subarray sum","Median","Sorted order"],ans:1,exp:"Kadane's is a classic DP algorithm for maximum subarray sum."},
  {q:"Which data structure is an array a base for?",opts:["Stack","Queue","Heap","All of the above"],ans:3,exp:"Stacks, queues and heaps can all be implemented using arrays."},
  {q:"The merge step in merge sort on arrays has complexity:",opts:["O(1)","O(log n)","O(n)","O(n log n)"],ans:2,exp:"Merging two sorted halves takes O(n) time."},
  {q:"Sparse arrays are best stored as:",opts:["Regular arrays","Linked lists","Hash maps","Balanced BST"],ans:2,exp:"Hash maps save space by only storing non-zero/non-null entries."},
  {q:"Dutch National Flag problem sorts an array of:",opts:["Strings","0s 1s and 2s","Negative numbers","Floats"],ans:1,exp:"DNF partitions an array into three groups: 0s, 1s, and 2s."},
  {q:"Binary search on a sorted array runs in:",opts:["O(n)","O(log n)","O(1)","O(n log n)"],ans:1,exp:"Binary search halves the search space each step."},
  {q:"What is a circular array?",opts:["Array that grows","Array where last element connects to first","Sorted array","Multi-dim array"],ans:1,exp:"Circular arrays use modulo to wrap around."},
  {q:"Sliding window technique is used for:",opts:["Sorting","Finding subarray of fixed/variable size","Graph traversal","Hashing"],ans:1,exp:"Sliding window efficiently processes contiguous subarrays."},
  {q:"Which is NOT a valid array traversal?",opts:["Forward","Backward","Random access","Diagonal (1D array)"],ans:3,exp:"Diagonal traversal doesn't apply to 1D arrays."},
  {q:"ArrayList in Java vs Array: main difference?",opts:["ArrayList is fixed size","Array is dynamic","ArrayList is dynamic","No difference"],ans:2,exp:"ArrayList grows dynamically; regular arrays have fixed size."},
  {q:"How do you find the missing number in an array of 1..N?",opts:["Sum of 1..N - actual sum","Sort then scan","Hashing","All of the above"],ans:3,exp:"Summation, sorting, and hashing are all valid methods for finding a missing number."},
  {q:"Which searching algorithm works best for unsorted arrays?",opts:["Binary Search","Linear Search","Interpolation Search","Jump Search"],ans:1,exp:"Linear search is the only option for unsorted arrays unless you sort first."},
  {q:"In a Sparse Array, most elements are:",opts:["Positive","Negative","Zero or the same value","Prime numbers"],ans:2,exp:"Sparse arrays have many zero or null elements."},
  {q:"What is the overhead of a dynamic array compared to a static array?",opts:["Less memory","More CPU time for access","Occasional resizing cost","None"],ans:2,exp:"Dynamic arrays occasionally need to resize (O(n) cost, but O(1) amortized)."},
  {q:"Which property allows an array to have O(1) access?",opts:["Pointer arithmetic & contiguous memory","Sorting","Hashing","Binary searchability"],ans:0,exp:"Index access is calculated as BaseAddress + Index * ElementSize."},
  {q:"A Bit Array is used for:",opts:["Storing very large numbers","Efficiently storing boolean flags","Sorting floats","Graph traversal only"],ans:1,exp:"Bit arrays/bitsets store bits to represent flags compactly."},
  {q:"Array intersection can be found in O(N+M) using:",opts:["Two nested loops","Hashing one array and checking other","Sorting both then two pointers","Both B and C"],ans:3,exp:"Both hashing and two-pointer (with sorting) methods work in O(N+M) or O(N log N)."},
  {q:"Transposing a 2D array means:",opts:["Reversing the array","Changing rows to columns","Deleting diagonal elements","Rotating 180 degrees"],ans:1,exp:"Transposition swaps indices (i, j) to (j, i)."},
  {q:"What is the 'Best Case' for finding an element in an array?",opts:["O(1)","O(n)","O(log n)","O(0)"],ans:0,exp:"Best case is finding the element at the first index checked."},
  {q:"Which language does NOT use 0-based indexing by default?",opts:["Python","Java","MATLAB","C++"],ans:2,exp:"MATLAB and Fortran use 1-based indexing."},
  {q:"A subarray is always:",opts:["Sorted","Contiguous","Equal to original array","Empty"],ans:1,exp:"Subarrays are contiguous parts of an array; subsequences don't have to be."},
  {q:"Array decay in C++ refers to:",opts:["Memory duplication","Array being treated as a pointer when passed to function","Memory leak","Deleting elements"],ans:1,exp:"In C/C++, arrays decay into pointers to their first elements when passed to functions."},
  {q:"The difference between a tuple and a list in Python is:",opts:["List is immutable","Tuple is immutable","No difference","List is faster"],ans:1,exp:"Lists can be changed; tuples cannot."},
  {q:"Which technique removes duplicates in O(n) using extra space?",opts:["Sorting","HashSet/Dictionary","Nested loops","Binary search"],ans:1,exp:"A hash set can store seen elements in O(n) total time."},
  {q:"Array data structure is fundamentally:",opts:["Non-linear","Linear","Hierarchical","Abstract only"],ans:1,exp:"Arrays store data in a linear, sequential manner."},
],

stacks: [
  {q:"What principle does a stack follow?",opts:["FIFO","LIFO","LILO","FILO"],ans:1,exp:"Stack is Last In, First Out."},
  {q:"Which operation adds an element to a stack?",opts:["enqueue","push","insert","add"],ans:1,exp:"push() adds an element to the top of the stack."},
  {q:"Which operation removes an element from a stack?",opts:["dequeue","pop","remove","delete"],ans:1,exp:"pop() removes and returns the top element."},
  {q:"What does peek() do on a stack?",opts:["Removes top","Adds element","Returns top without removing","Clears stack"],ans:2,exp:"peek() lets you view the top element without removing it."},
  {q:"Stack overflow occurs when:",opts:["Stack is empty","Stack exceeds its capacity","Two stacks merge","pop on empty"],ans:1,exp:"Pushing beyond capacity causes stack overflow."},
  {q:"Stacks are used in:",opts:["BFS","Function call management","Round-robin scheduling","All"],ans:1,exp:"The call stack manages function calls and returns."},
  {q:"Balanced parentheses checking uses:",opts:["Queue","Stack","Heap","Graph"],ans:1,exp:"A stack tracks unmatched opening brackets."},
  {q:"Infix to postfix conversion uses:",opts:["Queue","Stack","Both","Neither"],ans:1,exp:"A stack holds operators during infix-to-postfix conversion."},
  {q:"What is the time complexity of push and pop?",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"Both push and pop are O(1) operations."},
  {q:"Which data structure is used to implement undo/redo?",opts:["Queue","Stack","Heap","Tree"],ans:1,exp:"Two stacks (undo and redo) track state changes."},
  {q:"Evaluating a postfix expression uses:",opts:["Queue","Stack","Linked list","Array only"],ans:1,exp:"Operands are pushed; operators pop and combine them."},
  {q:"A stack is typically implemented using:",opts:["Array or Linked List","Graph","Heap","Tree"],ans:0,exp:"Both arrays and linked lists are common stack implementations."},
  {q:"What is the top of stack pointer initially?",opts:["0","1","-1","null"],ans:2,exp:"Top starts at -1 indicating an empty stack."},
  {q:"Tower of Hanoi uses which approach?",opts:["Iteration","Stack/Recursion","Queue","BFS"],ans:1,exp:"Recursion (which uses the call stack) solves Hanoi."},
  {q:"Min stack supports getMin() in:",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"An auxiliary stack tracks the current minimum."},
  {q:"DFS graph traversal uses:",opts:["Queue","Stack","Heap","Array"],ans:1,exp:"DFS uses a stack (explicit or implicit via recursion)."},
  {q:"Next Greater Element problem is solved using:",opts:["Sorting","Monotonic Stack","Heap","Queue"],ans:1,exp:"A monotonic decreasing stack finds next greater elements in O(n)."},
  {q:"Stock span problem complexity with stack:",opts:["O(n²)","O(n log n)","O(n)","O(1)"],ans:2,exp:"The stack-based approach runs in O(n) amortized."},
  {q:"Reversing a string is easy with:",opts:["Queue","Stack","Both","Heap"],ans:1,exp:"Push all chars, then pop to get reversed string."},
  {q:"Which is NOT a stack application?",opts:["Recursion","Browser back button","Breadth-First Search","Undo"],ans:2,exp:"BFS uses a queue, not a stack."},
  {q:"What is the time complexity of a Peek operation?",opts:["O(1)","O(n)","O(log n)","O(n²)"],ans:0,exp:"Peek only looks at the top element, which is indexed or pointed to: O(1)."},
  {q:"In a link-list implementation of a stack, 'Push' inserts at:",opts:["The end of the list","The beginning (Head) of the list","The middle","Random position"],ans:1,exp:"Inserting at head is O(1)."},
  {q:"Which of the following notation is also called as 'Reverse Polish Notation'?",opts:["Infix","Prefix","Postfix","None"],ans:2,exp:"Postfix notation is often called RPN."},
  {q:"If the elements A, B, C, D are pushed in order, what is the order of withdrawal?",opts:["ABCD","DCBA","BADC","ADCB"],ans:1,exp:"LIFO — Last In, First Out."},
  {q:"A stack is a ________ data structure.",opts:["Dynamic","Static","Both","Neither"],ans:2,exp:"Stacks can be static (array-based) or dynamic (list-based)."},
  {q:"What happens on 'Stack Underflow'?",opts:["Memory leaks","Program crashes/Error","Stack grows automatically","None"],ans:1,exp:"Underflow occurs when popping from an empty stack, typically leading to an error."},
  {q:"Arithmetic expression evaluation follows:",opts:["BODMAS","LIFO","Both","FIFO"],ans:2,exp:"Stacks implement operator precedence and associativity rules (BODMAS)."},
  {q:"A recursive function's variables are stored in:",opts:["Heap","Register","Stack","Global space"],ans:2,exp:"The process's call stack stores local variables for each recursive call frame."},
],

queues: [
  {q:"Queue follows which principle?",opts:["LIFO","FIFO","FILO","Random"],ans:1,exp:"Queue is First In, First Out."},
  {q:"Which operation adds to a queue?",opts:["push","enqueue","insert","append"],ans:1,exp:"enqueue() adds to the rear of the queue."},
  {q:"Which operation removes from a queue?",opts:["pop","dequeue","delete","remove"],ans:1,exp:"dequeue() removes from the front of the queue."},
  {q:"BFS uses which data structure?",opts:["Stack","Heap","Queue","Tree"],ans:2,exp:"BFS explores level by level using a queue."},
  {q:"A circular queue solves:",opts:["Overflow","Memory waste in linear queue","Underflow","Sorting"],ans:1,exp:"Circular queues reuse freed slots at the front."},
  {q:"Priority queue serves elements by:",opts:["FIFO","LIFO","Priority","Random"],ans:2,exp:"Elements with higher priority are dequeued first."},
  {q:"Double-ended queue (Deque) supports insertion at:",opts:["Front only","Rear only","Both ends","Neither"],ans:2,exp:"Deque allows insert/delete at both front and rear."},
  {q:"Time complexity of enqueue and dequeue with linked list:",opts:["O(n)","O(1)","O(log n)","O(n²)"],ans:1,exp:"With head and tail pointers, both operations are O(1)."},
  {q:"Printer job scheduling uses:",opts:["Stack","Queue","Tree","Graph"],ans:1,exp:"Jobs are printed in the order they arrive — FIFO."},
  {q:"Which is a real-world queue example?",opts:["Undo in editor","Call center waiting","DFS traversal","Tower of Hanoi"],ans:1,exp:"Call center holds calls in a queue until an agent is free."},
  {q:"What is queue underflow?",opts:["Queue full","Dequeue from empty queue","Insert at wrong end","None"],ans:1,exp:"Dequeuing from an empty queue causes underflow."},
  {q:"Level order traversal of a tree uses:",opts:["Stack","Queue","Recursion only","DFS"],ans:1,exp:"A queue holds each level's nodes for processing."},
  {q:"Sliding window maximum uses:",opts:["Stack","Deque","Both","Heap alone"],ans:1,exp:"A deque maintains the indices of maximum elements."},
  {q:"A queue implemented with two stacks has amortized enqueue/dequeue:",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"Each element is pushed/popped at most twice, giving O(1) amortized."},
  {q:"Task scheduling in OS uses:",opts:["Queue","Stack","Heap","Graph"],ans:0,exp:"Ready queues hold processes waiting for the CPU."},
  {q:"Which is NOT a queue variant?",opts:["Circular Queue","Priority Queue","Deque","Min Stack"],ans:3,exp:"Min Stack is a stack variant, not a queue."},
  {q:"Front and rear pointers in a queue:",opts:["Always equal","Front chases rear","Rear chases front","Never change"],ans:1,exp:"Front moves forward as elements are dequeued."},
  {q:"Queue is full when (array-based circular):",opts:["front==rear","(rear+1)%n==front","rear==n","front==0"],ans:1,exp:"(rear+1)%n == front means the queue is full."},
  {q:"Message queues in systems like Kafka are based on:",opts:["Stack","Queue","Tree","Graph"],ans:1,exp:"Kafka partitions act as distributed queues."},
  {q:"Hot potato game simulation uses:",opts:["Stack","Queue","Heap","BST"],ans:1,exp:"Items are passed around a circular queue."},
  {q:"Which data structure is better suited for a Breadth-First Search (BFS)?",opts:["Stack","Queue","Priority Queue","Array"],ans:1,exp:"BFS uses a queue to visit nodes level by level."},
  {q:"What is the complexity of deleting the middle element of a queue?",opts:["O(1)","O(n)","O(log n)","O(n log n)"],ans:1,exp:"You must dequeue and re-enqueue approximately n/2 elements."},
  {q:"In a priority queue, multiple elements with the same priority are usually:",opts:["FIFO","LIFO","Random","Sorted by value"],ans:0,exp:"Standard priority queues handle same-priority elements in arrival order (FIFO)."},
  {q:"A double-ended queue (Deque) can act as:",opts:["Stack only","Queue only","Both Stack and Queue","Heap"],ans:2,exp:"Deque allows O(1) ops at both ends."},
  {q:"A 'Blocking Queue' is used in multithreading to:",opts:["Stop all threads","Handle producer-consumer synchronization","Save memory","Prevent data races only"],ans:1,exp:"Blocking queues wait for data or space, coordinating production and consumption."},
],

loops: [
  {q:"Which loop is guaranteed to execute at least once?",opts:["for","while","do-while","for-each"],ans:2,exp:"do-while checks condition AFTER executing the body."},
  {q:"What does 'break' do in a loop?",opts:["Skips current iteration","Exits loop immediately","Restarts loop","None"],ans:1,exp:"break exits the enclosing loop immediately."},
  {q:"What does 'continue' do?",opts:["Exits loop","Skips rest of current iteration","Restarts whole loop","Pauses"],ans:1,exp:"continue skips to the next iteration."},
  {q:"Infinite loop condition in while:",opts:["while(false)","while(0)","while(true)","while(null)"],ans:2,exp:"while(true) never becomes false, causing an infinite loop."},
  {q:"Nested loop time complexity (both O(n)):",opts:["O(n)","O(2n)","O(n²)","O(log n)"],ans:2,exp:"Two nested loops each of size n yield O(n²)."},
  {q:"for(int i=0; i<5; i++) runs how many times?",opts:["4","5","6","0"],ans:1,exp:"i goes 0,1,2,3,4 — 5 iterations."},
  {q:"for-each loop is best for:",opts:["Index-based access","Modifying elements","Iterating collections","Random access"],ans:2,exp:"for-each cleanly iterates over all elements of a collection."},
  {q:"Which loop is best when iteration count is unknown?",opts:["for","while","do-while","for-each"],ans:1,exp:"while is ideal when we don't know the count upfront."},
  {q:"Loop invariant is:",opts:["Condition that breaks loop","Property true before each iteration","Loop counter","Exit condition"],ans:1,exp:"A loop invariant holds true before and after each iteration."},
  {q:"How to iterate backwards over an array of size n?",opts:["i=0 to n","i=n to 0","i=n-1; i>=0; i--","i=n; i>0; i++"],ans:2,exp:"Start at n-1 and decrement until i is 0."},
  {q:"What is an off-by-one error?",opts:["Wrong data type","Loop runs one too many or few","Null pointer","Divide by zero"],ans:1,exp:"Off-by-one errors cause loops to run one iteration too many or too few."},
  {q:"Fibonacci sequence is naturally computed with:",opts:["Single loop","Nested loops","Recursion only","Switch"],ans:0,exp:"A single loop with two variables computes Fibonacci iteratively."},
  {q:"Complexity of: for i in range(n): for j in range(i):",opts:["O(n)","O(n log n)","O(n²)","O(2^n)"],ans:2,exp:"The inner loop runs 0+1+...+(n-1) = n(n-1)/2 times → O(n²)."},
  {q:"Which Python construct replaces many loops?",opts:["switch","list comprehension","goto","pass"],ans:1,exp:"List comprehensions provide compact loop-like syntax."},
  {q:"Loop unrolling is used for:",opts:["Readability","Performance optimization","Debugging","Recursion"],ans:1,exp:"Unrolling reduces loop overhead by doing multiple steps per iteration."},
  {q:"What is a sentinel value in a loop?",opts:["Loop counter","Special value ending input","Break condition","None"],ans:1,exp:"A sentinel is a magic value that signals the end of input."},
  {q:"Which is better for summing an array: for or while?",opts:["Always for","Always while","Both equivalent","Depends on language"],ans:2,exp:"Both achieve the same result; preference is style."},
  {q:"range(1,10,2) in Python produces:",opts:["1 3 5 7 9","2 4 6 8","1 2 ... 10","0 2 4 6 8"],ans:0,exp:"Starts at 1, ends before 10, step 2: 1,3,5,7,9."},
  {q:"Bubble sort uses how many nested loops?",opts:["1","2","3","4"],ans:1,exp:"Two nested loops compare adjacent elements."},
  {q:"Early exit optimization in loops uses:",opts:["continue","break","return","All of above"],ans:3,exp:"break, return, and sometimes continue enable early exit."},
  {q:"What happens if the condition of a 'while' loop is initially false?",opts:["Executes once","Infinite loop","Skips body entirely","Compiler error"],ans:2,exp:"While loops check condition BEFORE execution."},
  {q:"A loop that never ends is called a(n):",opts:["Nested loop","Infinite loop","Circular loop","Logic loop"],ans:1,exp:"Infinite loops occur when exit conditions are never met."},
  {q:"In a 'for' loop, the initialization happens:",opts:["Every iteration","Only once at the start","Only if condition is true","At the end"],ans:1,exp:"The initialization expression runs once before the loop begins."},
  {q:"Which loop is more suitable for iterating a fixed number of times?",opts:["While","For","Do-While","Until"],ans:1,exp:"'For' loops are designed for defined counts."},
],

sorting: [
  {q:"Which sort has best average-case complexity?",opts:["Bubble Sort","Insertion Sort","Quick Sort","Selection Sort"],ans:2,exp:"Quick Sort averages O(n log n)."},
  {q:"Merge Sort time complexity:",opts:["O(n²)","O(n log n)","O(n)","O(log n)"],ans:1,exp:"Merge sort always runs in O(n log n)."},
  {q:"Which sort is stable?",opts:["Quick Sort","Heap Sort","Merge Sort","Selection Sort"],ans:2,exp:"Merge sort preserves relative order of equal elements."},
  {q:"Counting sort works best when:",opts:["Data is large","Range of values is known and small","Data is random","All cases"],ans:1,exp:"Counting sort is O(n+k) where k is the value range."},
  {q:"Heap sort uses which data structure?",opts:["Stack","Queue","Max-Heap","BST"],ans:2,exp:"Heap sort builds a max-heap then extracts elements."},
  {q:"Worst case of Quick Sort:",opts:["O(n log n)","O(n)","O(n²)","O(log n)"],ans:2,exp:"Worst case occurs with a sorted array and bad pivot choice."},
  {q:"Radix sort is:",opts:["Comparison-based","Non-comparison-based","Both","Neither"],ans:1,exp:"Radix sort uses digit positions, not comparisons."},
  {q:"Insertion sort is efficient for:",opts:["Large random arrays","Small or nearly sorted arrays","Strings only","All"],ans:1,exp:"Insertion sort is O(n) on nearly sorted data."},
  {q:"Which sort has O(1) space complexity?",opts:["Merge Sort","Radix Sort","Quick Sort (in-place)","Counting Sort"],ans:2,exp:"In-place quick sort uses O(log n) stack space but O(1) extra."},
  {q:"Shell sort is an improvement of:",opts:["Bubble Sort","Merge Sort","Insertion Sort","Selection Sort"],ans:2,exp:"Shell sort generalizes insertion sort with gap sequences."},
  {q:"Which sort uses divide and conquer?",opts:["Bubble Sort","Quick Sort","Insertion Sort","Selection Sort"],ans:1,exp:"Quick sort partitions and recursively sorts sub-arrays."},
  {q:"Timsort (Python's default) combines:",opts:["Bubble + Merge","Insertion + Merge","Quick + Heap","Counting + Radix"],ans:1,exp:"Timsort uses insertion sort for small runs and merge sort overall."},
  {q:"External sorting handles:",opts:["Small datasets","Data too large for RAM","Encrypted data","Integers only"],ans:1,exp:"External sorting uses disk when data doesn't fit in memory."},
  {q:"Bubble sort makes n-1 passes for n elements in worst case. True?",opts:["True","False","Depends","Sometimes"],ans:0,exp:"n-1 passes are needed for fully reverse-sorted input."},
  {q:"Best case time complexity of Bubble Sort (optimized):",opts:["O(n²)","O(n log n)","O(n)","O(1)"],ans:2,exp:"Optimized bubble sort is O(n) on already sorted arrays."},
],

searching: [
  {q:"Linear search time complexity:",opts:["O(1)","O(log n)","O(n)","O(n²)"],ans:2,exp:"In the worst case, linear search checks every element."},
  {q:"Binary search requires the array to be:",opts:["Unsorted","Sorted","Random","Unique"],ans:1,exp:"Binary search only works on sorted arrays."},
  {q:"Binary search time complexity:",opts:["O(n)","O(log n)","O(1)","O(n log n)"],ans:1,exp:"Each step halves the search space → O(log n)."},
  {q:"Jump search optimal block size:",opts:["n/2","√n","log n","n²"],ans:1,exp:"√n is the optimal block size for jump search."},
  {q:"Interpolation search works best for:",opts:["Random data","Uniformly distributed data","String data","Graph data"],ans:1,exp:"Interpolation search is O(log log n) for uniform distributions."},
  {q:"Exponential search is useful when:",opts:["Array size is known","Array size is infinite/unknown","Data is unsorted","All"],ans:1,exp:"Exponential search finds the range first, then uses binary search."},
  {q:"Ternary search divides into:",opts:["2 parts","3 parts","4 parts","log n parts"],ans:1,exp:"Ternary search splits the array into three equal parts."},
  {q:"Which search algorithm is best for linked lists?",opts:["Binary","Jump","Linear","Interpolation"],ans:2,exp:"Linear search is the only option for non-random-access structures."},
  {q:"Hashing provides average search time of:",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"Hash tables give O(1) average lookup time."},
  {q:"DFS and BFS are graph searching algorithms. DFS uses:",opts:["Queue","Stack","Heap","Array"],ans:1,exp:"DFS uses a stack (or recursion's call stack)."},
  {q:"A* search algorithm is used in:",opts:["Database indexing","Pathfinding/AI","Sorting","Compression"],ans:1,exp:"A* finds the shortest path using a heuristic function."},
  {q:"Fibonacci search uses:",opts:["Fibonacci numbers to divide","Random pivot","Linear scan","Hashing"],ans:0,exp:"Fibonacci search uses Fibonacci numbers to narrow the search range."},
  {q:"Which is faster for large sorted arrays?",opts:["Linear","Binary","Jump","All equal"],ans:1,exp:"Binary search is O(log n) vs O(n) for linear."},
  {q:"Sentinel linear search reduces comparisons by:",opts:["Eliminating boundary check","Sorting first","Hashing","Doubling"],ans:0,exp:"A sentinel value at the end removes the need to check length each iteration."},
  {q:"Rabin-Karp algorithm searches for:",opts:["Number in array","Pattern in string","Node in graph","Key in BST"],ans:1,exp:"Rabin-Karp uses hashing for string pattern matching."},
],

trees: [
  {q:"Height of a tree with only a root node:",opts:["0","1","-1","Undefined"],ans:0,exp:"A single root node has height 0."},
  {q:"BST in-order traversal gives:",opts:["Random order","Sorted ascending order","Reverse sorted","Level order"],ans:1,exp:"In-order traversal of a BST visits nodes in sorted ascending order."},
  {q:"Maximum nodes in a binary tree of height h:",opts:["2h","2h+1 – 1","h²","2h – 1"],ans:1,exp:"A full binary tree of height h has 2^(h+1) – 1 nodes."},
  {q:"AVL tree maintains:",opts:["Height balance (|BF| ≤ 1)","All nodes equal","Sorted order only","Minimum height"],ans:0,exp:"AVL trees keep balance factor ≤ 1 at every node."},
  {q:"Red-Black tree ensures O(log n) by:",opts:["Height balance","Color properties limiting height","Random pivots","Sorted insertion"],ans:1,exp:"Color constraints ensure the tree's height is O(log n)."},
  {q:"A heap is a:",opts:["BST","Complete binary tree with heap property","Balanced BST","Graph"],ans:1,exp:"A heap is a complete binary tree with parent ≥ (or ≤) children."},
  {q:"Minimum spanning tree algorithms include:",opts:["Dijkstra","Kruskal and Prim","Bellman-Ford","Floyd-Warshall"],ans:1,exp:"Kruskal's and Prim's are the classic MST algorithms."},
  {q:"Trie data structure is used for:",opts:["Sorting numbers","Prefix string search","Graph traversal","Heap operations"],ans:1,exp:"Tries store strings and allow fast prefix lookups."},
  {q:"Segment tree supports:",opts:["O(log n) range queries and updates","O(1) insert","Sorting","Graph coloring"],ans:0,exp:"Segment trees handle range sum, min, max queries in O(log n)."},
  {q:"B-tree is commonly used in:",opts:["RAM","Databases and file systems","Sorting","Heaps"],ans:1,exp:"B-trees minimize disk I/O for database indexing."},
  {q:"Level order traversal uses:",opts:["Stack","Queue","Heap","Recursion only"],ans:1,exp:"A queue holds nodes level by level."},
  {q:"Lowest Common Ancestor (LCA) finds:",opts:["Deepest node","Shallowest common ancestor of two nodes","Root","Leaf"],ans:1,exp:"LCA is the deepest node that is an ancestor of both given nodes."},
  {q:"Complete binary tree has:",opts:["All leaves at same level","All levels full except possibly last, filled left to right","No leaves","Single child only"],ans:1,exp:"Complete binary trees fill levels left to right."},
  {q:"Binary Indexed Tree (Fenwick Tree) handles:",opts:["Prefix sums efficiently","Graph MST","String matching","Sorting"],ans:0,exp:"Fenwick trees support prefix sum queries in O(log n)."},
  {q:"Huffman encoding uses a:",opts:["Max-heap","Min-heap","BST","Trie"],ans:1,exp:"A min-heap merges the two lowest-frequency nodes repeatedly."},
],

graphs: [
  {q:"A graph G=(V,E) where every node connects to every other is called:",opts:["Sparse graph","Dense graph","Complete graph","Null graph"],ans:2,exp:"A complete graph has an edge between every pair of vertices."},
  {q:"DFS time complexity on a graph:",opts:["O(V)","O(E)","O(V+E)","O(V²)"],ans:2,exp:"DFS visits every vertex and edge once."},
  {q:"Dijkstra's algorithm finds:",opts:["MST","Shortest path from single source","All-pairs shortest path","Topological order"],ans:1,exp:"Dijkstra finds shortest paths from one source to all others."},
  {q:"Dijkstra's algorithm does NOT work for:",opts:["Directed graphs","Negative weight edges","Dense graphs","Weighted graphs"],ans:1,exp:"Negative weights break Dijkstra's greedy assumption."},
  {q:"Topological sort applies to:",opts:["Undirected graphs","Directed Acyclic Graphs (DAGs)","Cyclic graphs","Complete graphs"],ans:1,exp:"Topological sort only exists for DAGs."},
  {q:"Bellman-Ford algorithm handles:",opts:["Only positive weights","Negative weights (detects negative cycles)","Only MST","Unweighted graphs"],ans:1,exp:"Bellman-Ford relaxes edges V-1 times and detects negative cycles."},
  {q:"Floyd-Warshall finds:",opts:["SSSP","All-pairs shortest path","MST","Topological sort"],ans:1,exp:"Floyd-Warshall uses dynamic programming for all-pairs shortest path."},
  {q:"A graph with no cycles is called:",opts:["Cyclic","Acyclic","Dense","Complete"],ans:1,exp:"Graphs without cycles are acyclic; trees are a special case."},
  {q:"BFS is used to find:",opts:["Shortest path in unweighted graph","MST","DFS","Topological sort"],ans:0,exp:"BFS explores levels and finds shortest unweighted paths."},
  {q:"Union-Find data structure is used in:",opts:["DFS","Kruskal's MST","Dijkstra","BFS"],ans:1,exp:"Union-Find efficiently detects cycles in Kruskal's algorithm."},
  {q:"A strongly connected component (SCC) has:",opts:["All nodes reachable from each other","No edges","One node","Minimum edges"],ans:0,exp:"Every node can reach every other node in an SCC."},
  {q:"In-degree of a node in a directed graph is:",opts:["Number of outgoing edges","Number of incoming edges","Total edges","Depth"],ans:1,exp:"In-degree counts how many edges point INTO a node."},
  {q:"Prim's algorithm builds MST by:",opts:["Sorting edges","Growing one tree from a source","Union-Find","Topological sort"],ans:1,exp:"Prim's greedily adds the minimum edge connecting the tree to a new node."},
  {q:"Bipartite graph can be colored with:",opts:["1 color","2 colors","3 colors","Any number"],ans:1,exp:"Bipartite graphs can have all vertices colored with 2 colors with no adjacent same-color pair."},
  {q:"Graph coloring problem is:",opts:["P-class","NP-complete","O(n log n)","Trivial"],ans:1,exp:"Optimal graph coloring is NP-complete."},
],

dp: [
  {q:"Dynamic programming solves problems by:",opts:["Brute force","Greedy choices","Memoization/tabulation of subproblems","Divide without merge"],ans:2,exp:"DP stores solutions to overlapping subproblems to avoid recomputation."},
  {q:"Fibonacci with DP reduces complexity to:",opts:["O(2^n)","O(n²)","O(n)","O(log n)"],ans:2,exp:"Memoization reduces Fibonacci from O(2^n) to O(n)."},
  {q:"0/1 Knapsack problem is solved in:",opts:["O(n)","O(n log n)","O(nW)","O(2^n) only"],ans:2,exp:"The DP table has n items × W capacity = O(nW) states."},
  {q:"Longest Common Subsequence (LCS) uses which approach?",opts:["Greedy","Divide and conquer","Dynamic programming","Backtracking"],ans:2,exp:"LCS builds a 2D DP table to find the longest common subsequence."},
  {q:"Edit distance problem computes:",opts:["Max matching","Min operations to convert one string to another","LCS","Sorting cost"],ans:1,exp:"Edit distance counts insert, delete, and replace operations."},
  {q:"Coin change problem (minimum coins) is solved by:",opts:["Greedy always","DP (bottom-up)","Recursion only","Sorting"],ans:1,exp:"Greedy fails some cases; DP guarantees optimal solution."},
  {q:"Matrix chain multiplication uses DP to minimize:",opts:["Matrix size","Number of multiplications","Memory","Time only"],ans:1,exp:"DP finds the optimal parenthesization to minimize scalar multiplications."},
  {q:"Longest Increasing Subsequence (LIS) DP runs in:",opts:["O(n)","O(n log n) with binary search","O(n²) basic","Both B and C"],ans:3,exp:"Basic DP is O(n²); with patience sorting/binary search it's O(n log n)."},
  {q:"Tabulation in DP is:",opts:["Top-down with memoization","Bottom-up filling table","Recursive only","Random"],ans:1,exp:"Tabulation (bottom-up) iteratively fills a table from base cases."},
  {q:"Optimal substructure means:",opts:["Problem has repeated subproblems","Optimal solution contains optimal solutions to subproblems","Greedy works","Recursion required"],ans:1,exp:"Optimal substructure is a key property for DP applicability."},
  {q:"Catalan numbers count the number of:",opts:["Prime numbers","Valid parenthesizations of n matrices","Fibonacci terms","Permutations"],ans:1,exp:"Catalan numbers count parenthesizations, BST structures, etc."},
  {q:"Egg drop problem is a classic example of:",opts:["Greedy","DP","Sorting","Graph"],ans:1,exp:"Egg drop minimizes worst-case trials using DP."},
  {q:"Partition equal subset sum is:",opts:["Always solvable","NP-complete; solved with DP","Greedy-solvable","O(n)"],ans:1,exp:"It's a variant of subset sum, solved with DP in O(n*sum) time."},
  {q:"Bitmask DP handles:",opts:["Large datasets","Small n (n≤20) subsets efficiently","Graphs only","Strings only"],ans:1,exp:"Bitmask DP encodes subset states as bits; feasible for small n."},
  {q:"DP on trees computes values like:",opts:["Max path sum, diameter","Sorting","BFS","Hashing"],ans:0,exp:"Tree DP handles subtree-dependent values like max path sum."},
],

hashing: [
  {q:"A hash function maps:",opts:["Small to large","Key to fixed-size hash value","Random to sorted","Sorted to random"],ans:1,exp:"Hash functions map arbitrary keys to a fixed-size table index."},
  {q:"Collision in hashing occurs when:",opts:["Two keys hash to same index","Table is full","Key is null","Hash is 0"],ans:0,exp:"A collision happens when two different keys produce the same hash."},
  {q:"Chaining resolves collisions using:",opts:["Probing","Linked lists at each bucket","Rebuilding table","Sorting"],ans:1,exp:"Chaining stores colliding elements in a linked list at the bucket."},
  {q:"Open addressing probes for:",opts:["Next available slot","Linked node","Secondary hash","New table"],ans:0,exp:"Open addressing searches for the next free slot in the table."},
  {q:"Load factor in a hash table is:",opts:["n/m (elements/buckets)","m/n","Total elements","Total buckets"],ans:0,exp:"Load factor = n/m where n is # elements and m is # buckets."},
  {q:"Average time complexity of hash table lookup:",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"With a good hash function, lookup is O(1) on average."},
  {q:"Double hashing uses:",opts:["Two hash functions","Two tables","Two keys","Two probes only"],ans:0,exp:"Double hashing applies a second hash function to calculate the probe step."},
  {q:"MD5 and SHA are examples of:",opts:["Encryption algorithms","Cryptographic hash functions","Sorting methods","Compression"],ans:1,exp:"MD5 and SHA are cryptographic hash functions."},
  {q:"HashMap vs HashTable in Java: HashTable is:",opts:["Faster","Thread-safe (synchronized)","Unsorted","Newer"],ans:1,exp:"HashTable is synchronized; HashMap is not."},
  {q:"Rehashing occurs when:",opts:["Table is too small (high load factor)","Key conflicts","All slots full","None"],ans:0,exp:"Rehashing resizes the table and re-inserts all elements when load factor exceeds a threshold."},
  {q:"Perfect hashing guarantees:",opts:["O(n) lookup","O(1) worst-case lookup","No collisions always","Dynamic resizing"],ans:1,exp:"Perfect hashing gives O(1) worst-case lookup with no collisions."},
  {q:"Hash set stores:",opts:["Key-value pairs","Unique keys only","Duplicate values","Sorted elements"],ans:1,exp:"A hash set contains only unique keys with no associated values."},
  {q:"FNV and MurmurHash are:",opts:["Sorting algorithms","Non-cryptographic hash functions","Encryption","Compression"],ans:1,exp:"FNV and MurmurHash are fast non-cryptographic hash functions."},
  {q:"Consistent hashing is used in:",opts:["Sorting","Distributed systems/caching","Trees","Queues"],ans:1,exp:"Consistent hashing distributes keys across nodes with minimal remapping."},
  {q:"Rabin-Karp string matching uses:",opts:["Trie","Rolling hash","BST","Heap"],ans:1,exp:"A rolling hash efficiently updates the hash as the window slides."},
],

numpy: [
  {q:"NumPy stands for:",opts:["New Python","Numerical Python","Number Python","None"],ans:1,exp:"NumPy = Numerical Python, a library for numerical computing."},
  {q:"How do you create a NumPy array from a list?",opts:["np.list([1,2,3])","np.array([1,2,3])","np.create([1,2,3])","array([1,2,3])"],ans:1,exp:"np.array() converts a Python list to a NumPy array."},
  {q:"NumPy array dtype for integers (default on most systems):",opts:["int8","int16","int64","int32"],ans:2,exp:"NumPy defaults to int64 on 64-bit systems."},
  {q:"np.zeros((3,3)) creates:",opts:["3x3 ones","3x3 zeros","Identity matrix","Random matrix"],ans:1,exp:"np.zeros fills an array of given shape with 0.0."},
  {q:"np.linspace(0, 1, 5) produces:",opts:["0.0 0.25 0.5 0.75 1.0","0 1 2 3 4","0.2 0.4 0.6 0.8 1.0","0 0.5 1"],ans:0,exp:"linspace creates 5 evenly spaced values between 0 and 1 inclusive."},
  {q:"NumPy broadcasting allows:",opts:["Only same shape arrays","Operations on arrays of compatible shapes","Sorting","Hashing"],ans:1,exp:"Broadcasting extends smaller arrays to match larger array shapes."},
  {q:"np.reshape(a, (2,3)) requires a to have:",opts:["6 elements","5 elements","Any size","3 elements"],ans:0,exp:"2×3 = 6, so the array must have exactly 6 elements."},
  {q:"Vectorized operations in NumPy are faster because:",opts:["Python loops","C-level implementation","GPU usage","More memory"],ans:1,exp:"NumPy operations are implemented in C, avoiding slow Python loops."},
  {q:"np.dot(A, B) computes:",opts:["Element-wise product","Matrix dot product","Matrix transpose","Inverse"],ans:1,exp:"np.dot computes matrix multiplication (dot product)."},
  {q:"np.transpose(a) is equivalent to:",opts:["a.T","a.inv()","a.flatten()","a.reshape(-1)"],ans:0,exp:"a.T is shorthand for the transpose."},
  {q:"np.where(condition, x, y) returns:",opts:["Indices where True","x where condition else y","Sorted array","Boolean array"],ans:1,exp:"np.where applies element-wise conditional selection."},
  {q:"Fancy indexing in NumPy means:",opts:["Slicing with step","Indexing with array of indices","Boolean mask only","Negative indexing"],ans:1,exp:"Fancy indexing uses an array of indices to select elements."},
  {q:"np.concatenate vs np.stack:",opts:["Same thing","concatenate joins existing axes; stack creates new axis","stack joins; concatenate creates","Neither"],ans:1,exp:"concatenate works along existing axes; vstack/hstack/stack create new axes."},
  {q:"np.linalg.inv(A) computes:",opts:["Transpose","Determinant","Inverse matrix","Eigenvalues"],ans:2,exp:"np.linalg.inv returns the multiplicative inverse of a matrix."},
  {q:"np.random.seed(42) sets:",opts:["Array size","Random seed for reproducibility","dtype","Array shape"],ans:1,exp:"Setting a seed makes random operations reproducible."},
  {q:"Which NumPy function finds the index of the maximum value?",opts:["np.max()","np.argmax()","np.find_max()","np.top()"],ans:1,exp:"argmax() returns the indices of the maximum values along an axis."},
  {q:"What is the shape of a 1D array in NumPy with 5 elements?",opts:["(5,1)","(1,5)","(5,)","(5)"],ans:2,exp:"1D arrays have a shape tuple with one element and a trailing comma."},
  {q:"Which operation is NOT element-wise by default in NumPy?",opts:["a + b","a * b","np.dot(a, b)","a / b"],ans:2,exp:"* is element-wise; np.dot() is matrix multiplication."},
  {q:"np.arange(0, 10, 2) produces:",opts:["[0, 2, 4, 6, 8]","[0, 2, 4, 6, 8, 10]","[2, 4, 6, 8, 10]","[0, 1, 2, ... 9]"],ans:0,exp:"arange() starts at 0, steps by 2, and is exclusive of the stop value (10)."},
  {q:"Creating an identity matrix of size 4:",opts:["np.ident(4)","np.eye(4)","np.ones((4,4))","np.diag(4)"],ans:1,exp:"np.eye(N) creates an N x N identity matrix."},
],

pandas: [
  {q:"Pandas DataFrame is best described as:",opts:["1D labeled array","2D labeled data structure","Dictionary","NumPy matrix"],ans:1,exp:"A DataFrame is a 2D table with labeled rows and columns."},
  {q:"pd.read_csv() reads:",opts:["JSON","Excel","CSV file into DataFrame","SQL"],ans:2,exp:"read_csv() loads comma-separated value files into a DataFrame."},
  {q:"df.head() shows:",opts:["Last 5 rows","First 5 rows","Column names","Data types"],ans:1,exp:"head() returns the first n rows (default 5)."},
  {q:"df.shape returns:",opts:["Number of columns","Number of rows","(rows, columns) tuple","Data types"],ans:2,exp:"shape is a tuple of (rows, columns)."},
  {q:"df.describe() shows:",opts:["First rows","Statistical summary","Column types","Missing values"],ans:1,exp:"describe() gives count, mean, std, min, quartiles, max."},
  {q:"df['col'].isnull().sum() counts:",opts:["Zeros","Non-null values","Null/NaN values","Duplicates"],ans:2,exp:"isnull() returns a boolean mask; sum() counts the True values."},
  {q:"df.dropna() does what?",opts:["Fills NaN","Drops rows/cols with NaN","Renames columns","Sorts data"],ans:1,exp:"dropna() removes rows (or columns) containing NaN values."},
  {q:"df.fillna(0) replaces:",opts:["Zeros with NaN","NaN with 0","All values with 0","Negatives with 0"],ans:1,exp:"fillna() fills missing values with the specified value."},
  {q:"GroupBy in Pandas is used for:",opts:["Sorting","Splitting data into groups for aggregation","Merging","Filtering only"],ans:1,exp:"groupby() splits data by a key and allows aggregation per group."},
  {q:"df.merge(df2, on='id') is like:",opts:["UNION in SQL","JOIN in SQL","GROUP BY","ORDER BY"],ans:1,exp:"merge() performs SQL-like joins on shared columns."},
  {q:"df.loc[] vs df.iloc[]:",opts:["Both label-based","loc is label-based; iloc is integer position-based","Both integer-based","No difference"],ans:1,exp:"loc uses row/column labels; iloc uses integer indices."},
  {q:"pd.get_dummies() is used for:",opts:["Filling NaN","One-hot encoding categorical variables","Sorting","Grouping"],ans:1,exp:"get_dummies() converts categorical columns to binary dummy variables."},
  {q:"df.pivot_table() creates:",opts:["Sorted DataFrame","Aggregated table with multi-dimensional grouping","Merged DataFrame","Transposed table"],ans:1,exp:"pivot_table is like an Excel pivot table — aggregates grouped data."},
  {q:"df.apply(func) applies func:",opts:["To row/column elements","To the whole DataFrame at once","Only to numeric columns","Only to strings"],ans:0,exp:"apply() passes each row or column to a function."},
  {q:"df.duplicated().sum() returns:",opts:["Number of unique values","Number of duplicate rows","Number of columns","NaN count"],ans:1,exp:"duplicated() marks duplicate rows; sum() counts them."},
  {q:"What is a Pandas Series?",opts:["A 2D table","A 1D labeled array","A type of loop","A database"],ans:1,exp:"Series is the 1D base data structure in Pandas."},
  {q:"Merging two DataFrames on an index is:",opts:["Joining","Concatenating","Aggregating","Filtering"],ans:0,exp:"Joining is a specific type of merge that uses indices."},
  {q:"df.rename(columns={'A': 'B'}) does what?",opts:["Deletes column A","Changes header 'A' to 'B'","Moves column A to B","Sorts column A"],ans:1,exp:"rename() updates column or index labels."},
  {q:"How to select rows where 'Age' > 30?",opts:["df[df['Age'] > 30]","df.select(Age > 30)","df.where('Age' > 30)","df.get(30)"],ans:0,exp:"Boolean indexing is the primary way to filter rows in Pandas."},
  {q:"pd.concat([df1, df2]) joins DataFrames:",opts:["Side by side (col)","Top to bottom (row)","Both","Neither"],ans:1,exp:"By default, concat stacks DataFrames vertically (axis=0)."},
],

linked_lists: [
  {q:"A singly linked list node contains:",opts:["Data only","Data and next pointer","Data, prev and next","Only pointer"],ans:1,exp:"Singly linked list nodes have data and one next pointer."},
  {q:"Time complexity to insert at head of linked list:",opts:["O(n)","O(log n)","O(1)","O(n²)"],ans:2,exp:"Inserting at the head requires no traversal — O(1)."},
  {q:"Detecting a cycle in linked list:",opts:["Sort then check","Floyd's cycle detection (tortoise and hare)","Hash all nodes","Count nodes"],ans:1,exp:"Floyd's algorithm uses slow and fast pointers to detect cycles."},
  {q:"Reversing a linked list in-place:",opts:["O(n) time, O(1) space","O(n) time, O(n) space","O(n²) time","Cannot be done"],ans:0,exp:"Iterative reversal with pointer redirection is O(n) time, O(1) space."},
  {q:"Doubly linked list advantage over singly:",opts:["Uses less memory","Can traverse in both directions","Faster insertion","Sorted by default"],ans:1,exp:"Doubly linked lists have prev pointers enabling backward traversal."},
  {q:"Finding middle of a linked list efficiently:",opts:["Count then traverse","Two pointers (slow/fast)","Sort first","Hash all"],ans:1,exp:"Slow pointer moves 1 step; fast moves 2. When fast reaches end, slow is at middle."},
  {q:"Linked list vs array: linked list advantage?",opts:["Faster access","Dynamic insert/delete, no shifting","Less memory","Better cache performance"],ans:1,exp:"Linked lists insert/delete in O(1) without shifting elements."},
  {q:"Merge two sorted linked lists:",opts:["O(n+m) time","O(n log n)","O(n²)","O(1)"],ans:0,exp:"Merging two lists of sizes n and m takes O(n+m) linear time."},
  {q:"XOR linked list uses:",opts:["Two pointers","XOR of prev and next addresses","Hashing","BST"],ans:1,exp:"XOR linked lists store prev XOR next in one pointer field."},
  {q:"Which problem uses LRU Cache with linked list?",opts:["Sorting","O(1) get/put cache eviction","Searching","Hashing only"],ans:1,exp:"LRU Cache uses a doubly linked list + hash map for O(1) operations."},
  {q:"K-th node from end in one pass:",opts:["Count total then subtract","Two pointers k apart","Sort desc","Recursion only"],ans:1,exp:"Advance first pointer k steps; then move both until first reaches end."},
  {q:"Palindrome check on linked list:",opts:["Reverse and compare","Find mid, reverse second half, compare","Both work","Cannot do"],ans:2,exp:"Both reversal approaches work; comparing with reversed second half is O(n) O(1) space."},
  {q:"Flattening a multilevel linked list is solved using:",opts:["BFS","DFS / stack","Sorting","Hashing"],ans:1,exp:"DFS or a stack flattens nested linked list levels."},
  {q:"Skip list provides search in:",opts:["O(n)","O(log n) expected","O(1)","O(n²)"],ans:1,exp:"Skip lists use multiple levels of linked lists for O(log n) average search."},
  {q:"In circular linked list, last node points to:",opts:["null","Itself","Head","Tail"],ans:2,exp:"In a circular linked list, the last node's next points back to head."},
],

recursion: [
  {q:"Recursion requires a _______ to stop.",opts:["Loop","Base case","Stack","Condition only"],ans:1,exp:"Without a base case, recursion runs infinitely and causes stack overflow."},
  {q:"Tail recursion can be optimized into:",opts:["Iteration","Memoization","Loops","All above"],ans:0,exp:"Tail-call optimization converts tail recursion to iterative code."},
  {q:"Tree recursion occurs when:",opts:["Function calls itself once","Function calls itself more than once","Base case missing","Iteration used"],ans:1,exp:"Tree recursion branches into multiple recursive calls per level."},
  {q:"Factorial n! recursively: base case is:",opts:["n==1 return 1","n==0 return 0","n==0 return 1","n>1 return n"],ans:2,exp:"0! = 1 is the standard base case for factorial."},
  {q:"Maximum recursion depth exceeded causes:",opts:["Syntax error","Stack overflow","Memory leak","Infinite loop"],ans:1,exp:"Too many recursive calls overflow the call stack."},
  {q:"Memoization in recursion stores:",opts:["Function call order","Results of previous calls to avoid recomputation","Base cases","None"],ans:1,exp:"Memoization caches computed results for re-use."},
  {q:"Tower of Hanoi with n disks needs:",opts:["n moves","n² moves","2^n – 1 moves","n log n moves"],ans:2,exp:"The optimal solution for n disks requires exactly 2^n – 1 moves."},
  {q:"Merge sort is recursive. Its space complexity:",opts:["O(1)","O(log n)","O(n)","O(n²)"],ans:2,exp:"Merge sort needs O(n) auxiliary space for merging."},
  {q:"Backtracking is an extension of:",opts:["Iteration","Greedy","Recursion","Sorting"],ans:2,exp:"Backtracking recursively tries choices and undoes them if they don't work."},
  {q:"N-Queens problem uses:",opts:["DP","Backtracking (recursive)","Greedy","Sorting"],ans:1,exp:"N-Queens backtracks when a queen placement leads to conflicts."},
  {q:"Depth of recursion equals:",opts:["Number of base cases","Maximum call stack depth","Array size","None"],ans:1,exp:"The depth is the maximum number of nested recursive calls at any point."},
  {q:"Mutual recursion involves:",opts:["One function calling itself","Two functions calling each other","Base case only","None"],ans:1,exp:"Mutual recursion: f() calls g() and g() calls f()."},
  {q:"Pow(x, n) with recursion in O(log n):",opts:["Divide n by 2 each step","Add x n times","Loop n times","Bit manipulation"],ans:0,exp:"Fast exponentiation squares x and halves n each recursive step."},
  {q:"Generating all subsets of a set uses:",opts:["Sorting","Recursion / Backtracking","Greedy","Hashing"],ans:1,exp:"Recursion includes/excludes each element to generate all 2^n subsets."},
  {q:"Flattening nested lists uses:",opts:["Loop only","Recursion on nested structures","Sorting","Queue"],ans:1,exp:"Recursion naturally handles arbitrary nesting depth."},
],

strings: [
  {q:"String length in Python:",opts:["s.length","s.size()","len(s)","s.count()"],ans:2,exp:"Python's built-in len() function returns the string length."},
  {q:"Strings in Java are:",opts:["Mutable","Immutable","Dynamic","Both"],ans:1,exp:"Java strings are immutable; modification creates a new String object."},
  {q:"Anagram check of two strings:",opts:["Sort both and compare","Compare length only","Hash character counts","Both A and C"],ans:3,exp:"Both sorting-based and frequency counting (hash) approaches work."},
  {q:"KMP algorithm is used for:",opts:["String sorting","Pattern matching in O(n+m)","Anagram check","Compression"],ans:1,exp:"KMP uses a failure function to avoid redundant comparisons in pattern matching."},
  {q:"Longest Palindromic Substring uses:",opts:["Brute force O(n³)","Manacher's algorithm O(n)","Both","Sorting"],ans:2,exp:"Both brute force and Manacher's (O(n)) solve longest palindromic substring."},
  {q:"String hashing is used in:",opts:["Sorting","Rabin-Karp search","Compression","Graph"],ans:1,exp:"Rabin-Karp uses rolling hashes for substring search."},
  {q:"Reverse a string in Python:",opts:["s.reverse()","s[::-1]","reverse(s)","s.flip()"],ans:1,exp:"Slice notation s[::-1] reverses a string in Python."},
  {q:"Time complexity of naive string matching:",opts:["O(n)","O(m)","O(n*m)","O(n+m)"],ans:2,exp:"The naive approach compares pattern at each position: O((n-m+1)*m) ≈ O(n*m)."},
  {q:"String builder in Java is preferred over '+' concatenation because:",opts:["Shorter code","Avoids O(n²) immutable string creation","Uses less stack","Both A and B"],ans:1,exp:"Each '+' creates a new String object; StringBuilder avoids this overhead."},
  {q:"isalnum() checks for:",opts:["Spaces","Alphabetic or numeric characters","Punctuation","Lowercase only"],ans:1,exp:"isalnum() returns True if all characters are alphanumeric."},
  {q:"Z-algorithm computes:",opts:["Palindrome","Z-array for pattern matching in O(n)","Suffix array","LCS"],ans:1,exp:"The Z-array at index i is the length of the longest substring starting at i matching a prefix."},
  {q:"Suffix array is used for:",opts:["Fast pattern matching in large texts","Sorting integers","Graph search","Hashing"],ans:0,exp:"Suffix arrays enable O(m log n) pattern search after O(n log n) preprocessing."},
  {q:"Run-length encoding compresses:",opts:["Random strings","Strings with consecutive repeated characters","Numbers","Binary trees"],ans:1,exp:"RLE replaces runs like 'AAAA' with '4A'."},
  {q:"String interning means:",opts:["Converting to int","Storing only one copy of each distinct string","Sorting","Hashing"],ans:1,exp:"String interning reuses string literals to save memory."},
  {q:"Regular expressions are used for:",opts:["Sorting","Pattern matching and text processing","Arithmetic","Recursion"],ans:1,exp:"Regex provides powerful pattern matching for text processing."},
],

};
