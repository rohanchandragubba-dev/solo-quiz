/* dsa_compendium.js — Massive System Vault of Knowledge (v3.0 Multi-Page) */
console.log("%c SYSTEM: DSA Compendium Knowledge Vault Loaded - Multi-Page System Active ", "background: #7c3aed; color: #fff; font-weight: bold;");

window.DSA_COMPENDIUM = {
  'Arrays': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 1: Foundations)</h2></div>
      <h3>Memory Layout</h3>
      <p>An <strong>array</strong> is a contiguous block of memory. If an array starts at address 1000 and each element is 4 bytes, the 5th element is at <code>1000 + (5 * 4) = 1020</code>.</p>
      <h3>Random Access</h3>
      <p>Because of this mathematical offset, accessing <code>arr[i]</code> is always <strong>O(1)</strong>. The computer doesn't need to traverse; it just calculates the address.</p>
      <h3>Arrays vs Lists</h3>
      <p>In low-level languages (C/C++), arrays have fixed sizes. In Python, <code>list</code> is actually a <strong>Dynamic Array</strong> that resizes itself (usually doubling) when it hits capacity.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 2: Static vs Dynamic)</h2></div>
      <h3>Static Arrays</h3>
      <ul>
        <li>Fixed size determined at compile time.</li>
        <li>Memory allocated on the stack.</li>
        <li>Fastest, but inflexible.</li>
      </ul>
      <h3>Dynamic Arrays (Amortized Analysis)</h3>
      <p>When a dynamic array is full, it creates a new array of 2x size and copies elements. This copy is O(N).</p>
      <p>However, since it only happens once every N insertions, the <strong>Amortized Time Complexity</strong> for <code>append()</code> is still <strong>O(1)</strong>.</p>
      <h3>Waste of Space</h3>
      <p>Dynamic arrays often use more memory than needed to avoid frequent resizing. A list of 1,000,001 elements might actually have memory allocated for 2,000,000.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 3: Complexity Masterclass)</h2></div>
      <h3>Standard Operations</h3>
      <ul>
        <li><strong>Access by Index:</strong> O(1)</li>
        <li><strong>Search (Unsorted):</strong> O(N)</li>
        <li><strong>Search (Sorted):</strong> O(log N) — Binary Search</li>
        <li><strong>Insert at End:</strong> O(1) amortized</li>
        <li><strong>Insert at Start/Middle:</strong> O(N) — must shift all subsequent elements</li>
        <li><strong>Delete:</strong> O(N) — must shift elements to fill the gap</li>
      </ul>
      <h3>Multidimensional Arrays</h3>
      <p>A 2D array <code>arr[rows][cols]</code> is usually stored as a 1D array in <strong>Row-Major Order</strong>: <code>index = row * total_cols + col</code>.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 4: Two-Pointer Technique)</h2></div>
      <h3>The Concept</h3>
      <p>Use two variables (pointers) to track indices. This reduces O(N²) nested loops to a single O(N) pass.</p>
      <h3>Type 1: Opposite Ends</h3>
      <p>Start one at 0 and one at length-1. Move them toward each other based on conditions.</p>
      <pre>
# Example: Reverse Array
while l < r:
    arr[l], arr[r] = arr[r], arr[l]
    l += 1; r -= 1</pre>
      <h3>Use Cases</h3>
      <ul>
        <li>Palindrome check</li>
        <li>Two Sum in sorted array</li>
        <li>Container With Most Water</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 5: Slow & Fast Pointers)</h2></div>
      <h3>The Concept</h3>
      <p>Both pointers start at the same end, but move at different speeds or based on different triggers.</p>
      <h3>Type 2: Slow/Fast</h3>
      <pre>
# Example: Remove Duplicates (Sorted)
slow = 0
for fast in range(1, len(arr)):
    if arr[fast] != arr[slow]:
        slow += 1
        arr[slow] = arr[fast]
return slow + 1</pre>
      <h3>Use Cases</h3>
      <ul>
        <li>Remove elements in-place</li>
        <li>Find middle of sequence</li>
        <li>Cycle detection (Floyd's)</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 6: Sliding Window - Fixed)</h2></div>
      <h3>The Concept</h3>
      <p>Maintain a "window" of size <strong>K</strong>. Instead of recalculating the sum of the window, just subtract the element leaving and add the one entering.</p>
      <pre>
# Max sum of subarray size K
window_sum = sum(arr[:k])
max_sum = window_sum
for i in range(k, len(arr)):
    window_sum += arr[i] - arr[i-k]
    max_sum = max(max_sum, window_sum)</pre>
      <h3>Why it's S-Rank</h3>
      <p>It turns an O(N*K) problem into an <strong>O(N)</strong> problem.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 7: Sliding Window - Dynamic)</h2></div>
      <h3>The Concept</h3>
      <p>The window size expands or shrinks based on a constraint (e.g., "sum ≤ target").</p>
      <pre>
# Smallest subarray with sum >= target
l, total, min_len = 0, 0, float('inf')
for r in range(len(arr)):
    total += arr[r]
    while total >= target:
        min_len = min(min_len, r - l + 1)
        total -= arr[l]
        l += 1</pre>
      <h3>Key Strategy</h3>
      <p>The <strong>right</strong> pointer always expands. The <strong>left</strong> pointer only shrinks when the condition is violated.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 8: Prefix Sums)</h2></div>
      <h3>The Concept</h3>
      <p>Precompute an array <code>P</code> where <code>P[i]</code> is the sum of all elements from index 0 to i.</p>
      <h3>The Formula</h3>
      <p>The sum of range <code>[L, R]</code> is simply: <code>P[R] - P[L-1]</code> (if L > 0, else P[R]).</p>
      <pre>
# Range Sum Queries
P = [0] * len(arr)
P[0] = arr[0]
for i in range(1, len(arr)):
    P[i] = P[i-1] + arr[i]
# Query (2, 5) -> P[5] - P[1]</pre>
      <h3>Use Cases</h3>
      <ul>
        <li>O(1) range sum queries after O(N) precomputation.</li>
        <li>Finding subarrays with specific sums.</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📦</span><h2>Arrays & Strings (Page 9: S-Rank Trials)</h2></div>
      <h3>Elite Challenges</h3>
      <ul>
        <li><strong>Trapping Rain Water:</strong> Use two pointers to track left/right max heights. O(N).</li>
        <li><strong>Product of Array Except Self:</strong> Use prefix and suffix products. O(N), O(1) extra space.</li>
        <li><strong>Merge Intervals:</strong> Sort by start time, then merge overlapping greedily. O(N log N).</li>
        <li><strong>Next Permutation:</strong> Find first decreasing pair from right, swap, then reverse the rest. O(N).</li>
      </ul>
      <p>Mastering these 9 pages marks you as a <strong>True Hunter</strong> of the Array Dungeon.</p>
    `
  ],
  'LinkedLists': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 1: Structure)</h2></div>
      <h3>The Node</h3>
      <p>A linked list consists of <strong>Nodes</strong>. Each node has two parts: <code>Value</code> and <code>Next</code> (pointer to the next node).</p>
      <pre>
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None</pre>
      <h3>Memory Fragmentation</h3>
      <p>Unlike arrays, nodes are scattered in memory. This prevents random access but allows for easy insertion anywhere if you have the pointer.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 2: Variants)</h2></div>
      <h3>1. Singly Linked List</h3>
      <p>Each node points forward only. End of list points to <code>null</code>.</p>
      <h3>2. Doubly Linked List</h3>
      <p>Each node has <code>next</code> and <code>prev</code>. Allows bidirectional traversal. Costs more memory (extra pointer per node).</p>
      <h3>3. Circular Linked List</h3>
      <p>The last node points back to the head. Used for round-robin scheduling.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 3: Complexity)</h2></div>
      <h3>Standard Operations</h3>
      <ul>
        <li><strong>Access/Search:</strong> O(N) — must start from head</li>
        <li><strong>Insert at Head:</strong> O(1)</li>
        <li><strong>Insert at Tail:</strong> O(1) if you have tail pointer, else O(N)</li>
        <li><strong>Delete at Head:</strong> O(1)</li>
        <li><strong>Delete at known Node:</strong> O(1) — just rewire pointers</li>
      </ul>
      <h3>The trade-off</h3>
      <p>Better than arrays for frequent insertions at the start/middle, worse for frequent lookups.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 4: Reversal)</h2></div>
      <h3>Iterative Approach</h3>
      <p>Keep track of <code>prev</code>, <code>curr</code>, and <code>next</code>. Flip pointers as you go.</p>
      <pre>
def reverse(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev</pre>
      <h3>Recursive Approach</h3>
      <p>Go to the end of the list first, then flip pointers while returning from recursion.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 5: Cycle Detection)</h2></div>
      <h3>Floyd's Algorithm</h3>
      <p>Move a <strong>slow</strong> pointer 1 step and a <strong>fast</strong> pointer 2 steps. If they ever meet, there is a cycle.</p>
      <pre>
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False</pre>
      <h3>Why it works</h3>
      <p>In a loop, the fast pointer will eventually "lap" the slow pointer.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 6: Middle & K-th Element)</h2></div>
      <h3>The Two-Pointer Trick</h3>
      <p>To find the middle of a list without counting the length: Move <code>fast</code> at 2x speed. When <code>fast</code> reaches the end, <code>slow</code> is exactly at the middle.</p>
      <pre>
def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow</pre>
      <h3>K-th from End</h3>
      <p>Move <code>fast</code> K steps ahead first. Then move both together. When <code>fast</code> hits the end, <code>slow</code> is at K-th from end.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 7: Merging & Sorting)</h2></div>
      <h3>Merge Two Sorted Lists</h3>
      <p>Use a <strong>dummy node</strong> to start the new list. Compare heads of both lists and attach the smaller one.</p>
      <h3>Sort List (Merge Sort)</h3>
      <p>Divide the list into two halves using the slow/fast pointer trick, recursively sort them, then merge.</p>
      <p>This is the best way to sort a linked list in <strong>O(N log N)</strong> time and <strong>O(log N)</strong> space.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 8: Advanced - LRU Cache)</h2></div>
      <h3>The Gold Standard</h3>
      <p>A Least Recently Used (LRU) Cache needs <strong>O(1)</strong> get and <strong>O(1)</strong> put. We use a <strong>HashMap</strong> + <strong>Doubly Linked List</strong>.</p>
      <ul>
        <li><strong>HashMap:</strong> Key -> Pointer to Node. Allows O(1) lookup.</li>
        <li><strong>DLL:</strong> Stores items in order of use. Most recent at head, least recent at tail.</li>
      </ul>
      <p>When an item is used, move its node to the head of the DLL. If full, delete from the tail.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔗</span><h2>Linked Lists (Page 9: Hunter Trials)</h2></div>
      <h3>S-Rank Challenges</h3>
      <ul>
        <li><strong>Copy List with Random Pointer:</strong> Use a hash map to map old nodes to new nodes.</li>
        <li><strong>Reverse Nodes in k-Group:</strong> Reverse segments of size k recursively. O(N).</li>
        <li><strong>Palindrome Linked List:</strong> Find middle, reverse second half, compare both halves.</li>
        <li><strong>Odd Even Linked List:</strong> Separate odd and even nodes into two lists, then join.</li>
      </ul>
    `
  ],
  'StacksQueues': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 1)</h2></div>
      <h3>Stack (LIFO)</h3>
      <p>Last-In, First-Out. Push and Pop occur at the same end. Peek allows viewing the top element.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 2)</h2></div>
      <h3>Queue (FIFO)</h3>
      <p>First-In, First-Out. Enqueue at the back, Dequeue from the front. Essential for sequential processing.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 3)</h2></div>
      <h3>Monotonic Stack</h3>
      <p>Maintains elements in sorted order. O(N) solution for the 'Next Greater Element' problem.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 4)</h2></div>
      <h3>Applications</h3>
      <ul>
        <li>Undo/Redo (Stack)</li>
        <li>Print Spooling (Queue)</li>
        <li>BFS Engine (Queue)</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 5)</h2></div>
      <h3>Deque</h3>
      <p>Double-ended queue. Supports O(1) operations at both ends. Powering sliding window optimizations.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 6)</h2></div>
      <h3>Circular Queue</h3>
      <p>Uses an array and two pointers (head/tail) to recycle memory space efficiently.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 7)</h2></div>
      <h3>Priority Queues</h3>
      <p>Elements have priority levels. Highest priority dequeued first. Usually implemented with Heaps.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📚</span><h2>Stacks & Queues (Page 8)</h2></div>
      <h3>Hunter Trials</h3>
      <ul>
        <li>Implement a queue using two stacks.</li>
        <li>Balanced Parentheses checker.</li>
        <li>Implement a Min-Stack with O(1) lookup.</li>
      </ul>
    `
  ],
  'Trees': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 1: Hierarchy)</h2></div>
      <p>Non-linear structure. Root node, child nodes, leaf nodes. Binary Trees allow max 2 children.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 2: Binary Search Tree)</h2></div>
      <p>Property: Left Child < Node < Right Child. Search time complexity: O(log N) in balanced trees.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 3: Traversal - DFS)</h2></div>
      <p>In-Order (Sorted BST), Pre-Order (Serialization), Post-Order (Bottom-up evaluation).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 4: Traversal - BFS)</h2></div>
      <p>Level-Order Traversal. Use a queue to visit nodes level by level from root down.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 5: Tree Height)</h2></div>
      <p>Maximum distance from root to leaf. Important for balancing and performance analysis.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 6: Balanced Trees)</h2></div>
      <p>AVL and Red-Black Trees. Self-balancing ensures O(log N) operations even in worst cases.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 7: Tree Depth)</h2></div>
      <p>Distance from root to a specific node. Used in finding Lowest Common Ancestors (LCA).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌳</span><h2>Trees (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Find the diameter of a Binary Tree.</li>
        <li>Check if two binary trees are identical.</li>
        <li>Find the maximum path sum between any two nodes.</li>
      </ul>
    `
  ],
  'Graphs': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 1: Representations)</h2></div>
      <p>Adjacency List (memory efficient) and Adjacency Matrix (O(1) edge lookup). O(V+E) vs O(V²).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 2: BFS Search)</h2></div>
      <p>Finds the shortest path in unweighted graphs. Level by level traversal starting from source.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 3: DFS Search)</h2></div>
      <p>Go deep before going wide. Essential for cycle detection and connectivity analysis.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 4: Directed/Undirected)</h2></div>
      <p>Directed (arrows) vs Undirected (simple lines). Affects cycle detection and path availability.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 5: Topological Sort)</h2></div>
      <p>For DAGs (Directed Acyclic Graphs). Dependency ordering. Kahn's Algorithm is the standard.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 6: Shortest Path)</h2></div>
      <p>Dijkstra's (weighted, positive) and Bellman-Ford (handles negative weights). Priority Queues are key.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 7: Minimum Spanning Tree)</h2></div>
      <p>Connecting all nodes with minimum edge weight sum. Kruskal's and Prim's algorithms.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🕸</span><h2>Graphs (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Find the number of islands in a 2D grid.</li>
        <li>Detect cycles in a directed graph.</li>
        <li>Course Schedule dependency resolution.</li>
      </ul>
    `
  ],
  'Sorting': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 1: Big O Breakdown)</h2></div>
      <ul>
        <li><strong>Merge/Heap Sort:</strong> O(N log N).</li>
        <li><strong>Quick Sort:</strong> O(N log N) average, O(N²) worst.</li>
        <li><strong>Bubble/Selection/Insertion:</strong> O(N²).</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 2: Merge Sort)</h2></div>
      <p>Divide and conquer. Stable and consistent O(N log N). Uses O(N) extra space for merging.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 3: Quick Sort)</h2></div>
      <p>In-place partitioning. Average O(N log N) but worst-case O(N²) if pivot selection is poor.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 4: Stability)</h2></div>
      <p>A stable sort preserves the relative order of equal elements. Essential for sorting by multiple keys.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 5: Insertion Sort)</h2></div>
      <p>Efficient for small datasets or nearly sorted arrays. O(N) best case time complexity.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 6: Heap Sort)</h2></div>
      <p>O(N log N) in-place sort using a max-heap. Not stable but memory efficient.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 7: Non-Comparison Sorts)</h2></div>
      <p>Counting Sort and Radix Sort. Can achieve O(N) time but only for specific data ranges.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔃</span><h2>Sorting (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Sort a list of strings by their lengths.</li>
        <li>Find the k-th largest element using QuickSelect.</li>
        <li>Sort an array containing only three distinct values.</li>
      </ul>
    `
  ],
  'Searching': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 1)</h2></div>
      <p>Linear Search O(N) for unsorted data. Binary Search O(log N) for sorted data.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 2)</h2></div>
      <p>Binary Search implementation: Repeatedly halving the search interval until the target is found.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 3)</h2></div>
      <p>Search in a 2D Matrix: Treat the rows and columns as a single sorted array for O(log(MN)).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 4)</h2></div>
      <p>Search in a Rotated Sorted Array: Binary search with extra checks for rotation point.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 5)</h2></div>
      <p>Finding first or last occurrence: Continue binary search after finding target to find boundaries.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 6)</h2></div>
      <p>Interpolation Search: Predictive search based on value distribution for O(log(log N)).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 7)</h2></div>
      <p>Exponential Search: Good for unbounded or infinite lists to find a range first.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔍</span><h2>Searching (Page 8)</h2></div>
      <ul>
        <li>Find the peak element in an array.</li>
        <li>Search for an element in a row-wise and column-wise sorted matrix.</li>
        <li>Binary Search on the answer space (e.g., minimum capacity needed).</li>
      </ul>
    `
  ],
  'HashTables': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 1)</h2></div>
      <p>Mapping keys to indices. O(1) average time for lookup, insert, and delete.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 2)</h2></div>
      <p>Hash Functions: Deterministic, fast, and uniform distribution to minimize collisions.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 3)</h2></div>
      <p>Collision Handling: Chaining (linked lists) and Open Addressing (Linear/Quadratic probing).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 4)</h2></div>
      <p>Load Factor and Resizing: Dynamic resizing to maintain O(1) performance as the table grows.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 5)</h2></div>
      <p>Hash Sets vs Hash Maps: Storing unique elements versus storing key-value pairs.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 6)</h2></div>
      <p>Frequency Counters: The most common pattern for solving string and array problems.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 7)</h2></div>
      <p>Two-Sum Optimization: Using a hash map to reduce O(N²) problems to O(N).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔑</span><h2>Hash Tables (Page 8)</h2></div>
      <ul>
        <li>Find the first non-repeating character in a stream.</li>
        <li>Implement a custom hash map with linked list chaining.</li>
        <li>Find the longest consecutive sequence in an array.</li>
      </ul>
    `
  ],
  'DynamicProgramming': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 1)</h2></div>
      <p>Optimal Substructure and Overlapping Subproblems. The core of efficient problem solving.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 2)</h2></div>
      <p>Memoization (Top-Down): Recursive approach with result caching to avoid redundancy.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 3)</h2></div>
      <p>Tabulation (Bottom-Up): Iterative approach using a DP table to build solutions.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 4)</h2></div>
      <p>Knapsack Problem: 0/1 Knapsack where each item is picked once or not at all.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 5)</h2></div>
      <p>Longest Common Subsequence: Finding the longest shared subsequence between two strings.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 6)</h2></div>
      <p>Longest Increasing Subsequence: A fundamental sequence optimization problem.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 7)</h2></div>
      <p>State Compression: Reducing space complexity by only keeping the last row of a DP table.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🧩</span><h2>Dynamic Programming (Page 8)</h2></div>
      <ul>
        <li>Solve the Coin Change problem for minimum coins.</li>
        <li>Count unique paths in a grid with obstacles.</li>
        <li>Word Break problem using DP.</li>
      </ul>
    `
  ],
  'Heaps': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 1: Concepts)</h2></div>
      <p>Complete Binary Tree. Max-Heap (parent ≥ child) and Min-Heap (parent ≤ child).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 2: Operations)</h2></div>
      <p>Push and Pop in O(log N). Peek in O(1). Essential for Priority Queues.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 3: Array Representation)</h2></div>
      <p>Child index: 2i+1, 2i+2. Parent index: (i-1)/2. Space-efficient complete tree.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 4: Heapify)</h2></div>
      <p>Transforming an array into a heap in O(N) time. Standard part of Heap Sort.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 5: K-th Largest)</h2></div>
      <p>Maintain a Min-Heap of size K. O(N log K) time complexity to find top elements.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 6: Median from Stream)</h2></div>
      <p>Using two heaps (Max-Heap & Min-Heap) to find the median of a dynamic stream in O(log N).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 7: Priority Queues)</h2></div>
      <p>The core structure behind Dijkstra's shortest path and Huffman coding algorithms.</p>
    `,
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">⛰</span><h2>Heaps (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Merge K sorted lists using a min-heap.</li>
        <li>Find the most frequent k elements in an array.</li>
        <li>Connect ropes with minimum cost using a heap.</li>
      </ul>
    `
  ],
  'Strings': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 1: Fundamentals)</h2></div>
      <p>Strings are immutable in many languages (like Python/Java). Every "modification" creates a new string. O(N) for string concatenation in a loop!</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 2: String Builder)</h2></div>
      <p>Use <code>"".join(list)</code> in Python or <code>StringBuilder</code> in Java to efficiently build strings in O(N) total time.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 3: Pattern Matching)</h2></div>
      <p>Finding a substring. Naive is O(NM). KMP (Knuth-Morris-Pratt) is O(N+M) using a prefix function.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 4: Anagrams & Palindromes)</h2></div>
      <p>Anagrams: Sort or use frequency map. Palindromes: Check <code>s == s[::-1]</code> or use Two Pointers.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 5: Rolling Hash)</h2></div>
      <p>Rabin-Karp algorithm. Use a rolling hash to compare substrings in O(1) after O(N) precomputation.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 6: Subsequence vs Substring)</h2></div>
      <p>Substring: Contiguous. Subsequence: Non-contiguous but maintains relative order. Different algorithms apply to each.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 7: Character Encoding)</h2></div>
      <p>ASCII (8-bit) and UTF-8 (variable width). Essential for handling international characters and low-level data.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">📝</span><h2>Strings (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Find the longest common prefix among an array of strings.</li>
        <li>Implement the <code>strStr()</code> function.</li>
        <li>Find the longest palindromic substring in a string.</li>
      </ul>
    `
  ],
  'Recursion': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 1: The Base Case)</h2></div>
      <p>A function calling itself. Must have a <strong>Base Case</strong> to stop and a <strong>Recursive Step</strong> to move toward the base case.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 2: Call Stack)</h2></div>
      <p>Each call adds a frame to the stack. Too many calls lead to <code>StackOverflowError</code>.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 3: Divide & Conquer)</h2></div>
      <p>Split problem into smaller subproblems (Merge Sort, Quick Sort). Combine results to solve the whole.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 4: Backtracking)</h2></div>
      <p>Explore all possibilities (DFS, N-Queens). If a path doesn't work, "backtrack" by undoing the last choice.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 5: Tail Recursion)</h2></div>
      <p>Optimization where the recursive call is the very last action. Some compilers can turn this into a loop.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 6: Recursion to Iteration)</h2></div>
      <p>Any recursive function can be written iteratively using an explicit stack. O(1) stack space vs O(N) recursion stack.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 7: Tree Recursion)</h2></div>
      <p>Multiple recursive calls within one function (e.g., Fibonacci). Leads to exponential time O(2ⁿ) without memoization.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔄</span><h2>Recursion (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Solve the Tower of Hanoi for N disks.</li>
        <li>Generate all subsets of a given set (Power Set).</li>
        <li>Permutations of a string using backtracking.</li>
      </ul>
    `
  ],
  'Greedy': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 1: Local Optimum)</h2></div>
      <p>At each step, make the choice that looks best <strong>right now</strong>. Hopes that local optima lead to a global optimum.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 2: When it Works)</h2></div>
      <p>Greedy Choice Property and Optimal Substructure. If a greedy choice can be part of an optimal solution, greedy works.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 3: Activity Selection)</h2></div>
      <p>Classic greedy problem. Sort tasks by <strong>End Time</strong>. Always pick the first available task to maximize count.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 4: Fractional Knapsack)</h2></div>
      <p>Items can be broken. Pick items with highest <code>value/weight</code> ratio first. O(N log N) for sorting.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 5: Huffman Coding)</h2></div>
      <p>Optimal prefix-free code for data compression. Uses a greedy approach with a Min-Heap to build the tree.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 6: Minimum Spanning Tree)</h2></div>
      <p>Prim's and Kruskal's are greedy algorithms. They pick the smallest available edge that doesn't form a cycle.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 7: Greedy vs DP)</h2></div>
      <p>Greedy: Fast, single pass. DP: Slower, explores multiple possibilities. Greedy doesn't always find the optimal (e.g., 0/1 Knapsack).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">💰</span><h2>Greedy (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Gas Station: Find the starting point to complete a circuit.</li>
        <li>Jump Game: Determine if you can reach the last index.</li>
        <li>Assign Cookies to children to maximize satisfaction.</li>
      </ul>
    `
  ],
  'BitManipulation': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 1: Operators)</h2></div>
      <ul>
        <li><strong>AND (&):</strong> 1 only if both are 1.</li>
        <li><strong>OR (|):</strong> 1 if either is 1.</li>
        <li><strong>XOR (^):</strong> 1 if exactly one is 1. (x ^ x = 0, x ^ 0 = x).</li>
        <li><strong>NOT (~):</strong> Flips all bits.</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 2: Shifts)</h2></div>
      <p><strong>Left Shift (<<):</strong> Multiplies by 2. <strong>Right Shift (>>):</strong> Divides by 2 (integer division).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 3: Common Tricks)</h2></div>
      <ul>
        <li>Check if even: <code>(n & 1) == 0</code>.</li>
        <li>Check power of 2: <code>n > 0 and (n & (n - 1)) == 0</code>.</li>
        <li>Swap x and y: <code>x^=y; y^=x; x^=y;</code>.</li>
      </ul>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 4: Masking)</h2></div>
      <p>Get i-th bit: <code>(n >> i) & 1</code>. Set i-th bit: <code>n | (1 << i)</code>. Clear i-th bit: <code>n & ~(1 << i)</code>.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 5: Hamming Weight)</h2></div>
      <p>Counting set bits (1s) in a number. Brian Kernighan’s algorithm: <code>n = n & (n - 1)</code> until 0. O(number of set bits).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 6: Single Number)</h2></div>
      <p>Find the one element that doesn't appear twice. XOR all elements; duplicates cancel out, leaving the single number.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 7: Bitmask DP)</h2></div>
      <p>Using an integer's bits as a set (boolean array) to solve exponential problems in O(2ⁿ * poly(n)).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🔢</span><h2>Bit Manipulation (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Reverse bits of a 32-bit unsigned integer.</li>
        <li>Count total set bits from 1 to N.</li>
        <li>Find the two unique numbers in an array where every other number appears twice.</li>
      </ul>
    `
  ],
  'Tries': [
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 1: Prefix Tree)</h2></div>
      <p>Retrieval tree. Each node stores a character. Paths from root represent prefixes or words. O(word_length) for all operations.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 2: Node Implementation)</h2></div>
      <pre>
class TrieNode:
    def __init__(self):
        self.children = {}
        self.isWord = False</pre>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 3: Insertion)</h2></div>
      <p>Iterate through word chars. If child doesn't exist, create it. Mark last node as <code>isWord = True</code>.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 4: Search & StartsWith)</h2></div>
      <p>Traverse path. If any char is missing → False. For <code>startsWith</code>, just ensure path exists. For <code>search</code>, also check <code>isWord</code>.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 5: Space Optimization)</h2></div>
      <p>Tries can use a lot of memory. Use a <strong>Radix Tree</strong> (compact trie) where nodes with one child are merged with their child.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 6: Autocomplete)</h2></div>
      <p>Find prefix node, then perform DFS to find all descendant nodes marked as words.</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 7: XOR Trie)</h2></div>
      <p>Store numbers bit by bit (0 or 1). Used to find maximum XOR pair in an array in O(N * 32).</p>
    `,
    `
      <div class="dsa-topic-header"><span style="font-size:2.5rem">🌲</span><h2>Tries (Page 8: Hunter Trials)</h2></div>
      <ul>
        <li>Implement a basic Trie with Insert, Search, and StartsWith.</li>
        <li>Word Search II: Find words from a dictionary in a 2D character grid.</li>
        <li>Add and Search Word: Support '.' as a wildcard character.</li>
      </ul>
    `
  ]
};
