// Flashcard decks for coding-interview drilling.
// front = the clue/prompt you see first. back = pattern name + template + complexity.
// Add cards here; deploy /web to Netlify and the APK picks it up. No rebuild.
window.CHEAT_VERSION = "2.0.0";

window.DECKS = [
{ id:"arrays", name:"Arrays & Strings", color:"#2563eb", cards:[
  { front:"Find a pair summing to target in a SORTED array.",
    pattern:"Two Pointers", big:"O(n) time · O(1) space",
    code:`i, j = 0, len(a)-1
while i < j:
    s = a[i] + a[j]
    if s == target: return (i, j)
    if s < target:  i += 1
    else:           j -= 1` },
  { front:"Longest substring with at most K distinct characters.",
    pattern:"Sliding Window", big:"O(n) time · O(k) space",
    code:`from collections import defaultdict
cnt = defaultdict(int); left = best = 0
for right, c in enumerate(s):
    cnt[c] += 1
    while len(cnt) > k:
        cnt[s[left]] -= 1
        if cnt[s[left]] == 0: del cnt[s[left]]
        left += 1
    best = max(best, right - left + 1)` },
  { front:"Count subarrays whose sum equals K.",
    pattern:"Prefix Sum + HashMap", big:"O(n) time · O(n) space",
    code:`from collections import defaultdict
seen = defaultdict(int); seen[0] = 1
total = res = 0
for x in nums:
    total += x
    res += seen[total - k]
    seen[total] += 1` },
]},
{ id:"binary-search", name:"Binary Search", color:"#7c3aed", cards:[
  { front:"Find a target in a sorted array in O(log n).",
    pattern:"Classic Binary Search", big:"O(log n)",
    code:`lo, hi = 0, len(a)-1
while lo <= hi:
    mid = lo + (hi-lo)//2
    if a[mid] == target: return mid
    if a[mid] < target:  lo = mid + 1
    else:                hi = mid - 1
return -1` },
  { front:"Minimize a value where feasibility is monotonic (min ship capacity, smallest divisor).",
    pattern:"Binary Search on Answer", big:"O(n log range)",
    code:`# ok(x) is monotonic: False...False True...True
while lo < hi:
    mid = lo + (hi-lo)//2
    if ok(mid): hi = mid
    else:       lo = mid + 1
return lo` },
]},
{ id:"heap", name:"Heaps", color:"#dc2626", cards:[
  { front:"Return the K largest elements.",
    pattern:"Min-heap of size K", big:"O(n log k)",
    code:`import heapq
h = []
for x in nums:
    heapq.heappush(h, x)
    if len(h) > k: heapq.heappop(h)
return h   # h[0] = k-th largest` },
  { front:"Merge K sorted lists into one sorted list.",
    pattern:"Heap of list heads", big:"O(N log k)",
    code:`import heapq
h = [(l[0], i, 0) for i,l in enumerate(lists) if l]
heapq.heapify(h); out = []
while h:
    val, li, ei = heapq.heappop(h)
    out.append(val)
    if ei+1 < len(lists[li]):
        heapq.heappush(h, (lists[li][ei+1], li, ei+1))` },
  { front:"Find the median of a stream of numbers as they arrive.",
    pattern:"Two Heaps (max-heap lo, min-heap hi)", big:"O(log n) add · O(1) median",
    code:`import heapq
lo, hi = [], []          # lo = max-heap (negated), hi = min-heap
def add(x):
    heapq.heappush(lo, -x)
    heapq.heappush(hi, -heapq.heappop(lo))
    if len(hi) > len(lo):
        heapq.heappush(lo, -heapq.heappop(hi))
def median():
    if len(lo) > len(hi): return -lo[0]
    return (-lo[0] + hi[0]) / 2` },
  { front:"Minimum number of meeting rooms for overlapping intervals.",
    pattern:"Sort by start + heap of end times", big:"O(n log n)",
    code:`import heapq
intervals.sort()
heap = []                # end times
for s, e in intervals:
    if heap and heap[0] <= s: heapq.heappop(heap)
    heapq.heappush(heap, e)
return len(heap)` },
]},
{ id:"linked-list", name:"Linked Lists", color:"#0891b2", cards:[
  { front:"Detect a cycle in a linked list with O(1) space.",
    pattern:"Fast & Slow Pointers (Floyd)", big:"O(n) time · O(1) space",
    code:`slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow is fast: return True
return False` },
  { front:"Reverse a singly linked list.",
    pattern:"Iterative pointer flip", big:"O(n) time · O(1) space",
    code:`prev = None
while head:
    nxt = head.next
    head.next = prev
    prev = head
    head = nxt
return prev` },
]},
{ id:"trees", name:"Trees", color:"#059669", cards:[
  { front:"Get the values of a BST in sorted order.",
    pattern:"In-order DFS", big:"O(n) time · O(h) space",
    code:`def inorder(root, out):
    if not root: return
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)` },
  { front:"Print a binary tree level by level.",
    pattern:"BFS with a queue", big:"O(n)",
    code:`from collections import deque
res, q = [], deque([root] if root else [])
while q:
    level = []
    for _ in range(len(q)):
        n = q.popleft(); level.append(n.val)
        if n.left:  q.append(n.left)
        if n.right: q.append(n.right)
    res.append(level)` },
]},
{ id:"graphs", name:"Graphs", color:"#d97706", cards:[
  { front:"Shortest path in an UNWEIGHTED graph / grid.",
    pattern:"BFS", big:"O(V + E)",
    code:`from collections import deque
seen = {start}; q = deque([start])
while q:
    node = q.popleft()
    for nb in graph[node]:
        if nb not in seen:
            seen.add(nb); q.append(nb)` },
  { front:"Order tasks with dependencies (course schedule, build order).",
    pattern:"Topological Sort (Kahn)", big:"O(V + E)",
    code:`from collections import deque
adj = [[] for _ in range(n)]; indeg = [0]*n
for u, v in edges:
    adj[u].append(v); indeg[v] += 1
q = deque(i for i in range(n) if indeg[i]==0)
order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v]==0: q.append(v)
return order if len(order)==n else []  # [] = cycle` },
  { front:"Group connected nodes / detect cycle in an undirected graph.",
    pattern:"Union-Find (DSU)", big:"~O(α(n)) per op",
    code:`p = list(range(n)); r = [0]*n
def find(x):
    while p[x] != x:
        p[x] = p[p[x]]        # path compression
        x = p[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False
    if r[ra] < r[rb]: ra, rb = rb, ra
    p[rb] = ra
    if r[ra] == r[rb]: r[ra] += 1
    return True` },
  { front:"Shortest path with NON-NEGATIVE edge weights.",
    pattern:"Dijkstra (heap)", big:"O(E log V)",
    code:`import heapq
dist = [float('inf')]*n; dist[src] = 0
pq = [(0, src)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (dist[v], v))` },
]},
{ id:"backtracking", name:"Backtracking", color:"#db2777", cards:[
  { front:"Generate all subsets (the power set).",
    pattern:"Backtracking: choose / explore / unchoose", big:"O(2^n)",
    code:`res = []
def bt(start, path):
    res.append(path[:])
    for i in range(start, len(nums)):
        path.append(nums[i])
        bt(i+1, path)
        path.pop()
bt(0, [])` },
  { front:"Generate all permutations of a list.",
    pattern:"Backtracking with used[]", big:"O(n · n!)",
    code:`res = []; used = [False]*len(nums)
def bt(path):
    if len(path)==len(nums):
        res.append(path[:]); return
    for i in range(len(nums)):
        if used[i]: continue
        used[i]=True; path.append(nums[i])
        bt(path)
        path.pop(); used[i]=False
bt([])` },
  { front:"Place N queens so none attack each other.",
    pattern:"Backtracking + column/diagonal sets", big:"exponential",
    code:`cols=set(); diag=set(); anti=set(); board=[]; res=[]
def bt(r):
    if r==n: res.append(board[:]); return
    for c in range(n):
        if c in cols or (r-c) in diag or (r+c) in anti: continue
        cols.add(c); diag.add(r-c); anti.add(r+c); board.append(c)
        bt(r+1)
        cols.discard(c); diag.discard(r-c); anti.discard(r+c); board.pop()
bt(0)` },
]},
{ id:"dp", name:"Dynamic Programming", color:"#4f46e5", cards:[
  { front:"Max sum with no two adjacent elements (House Robber).",
    pattern:"1D DP, roll two vars", big:"O(n) time · O(1) space",
    code:`prev = cur = 0
for x in nums:
    prev, cur = cur, max(cur, prev + x)
return cur` },
  { front:"Max value of items under a weight capacity, each item once.",
    pattern:"0/1 Knapsack (iterate capacity backward)", big:"O(n·W)",
    code:`dp = [0]*(W+1)
for i in range(len(weights)):
    for w in range(W, weights[i]-1, -1):
        dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
return dp[W]` },
  { front:"Min cost path through a grid (top-left to bottom-right).",
    pattern:"2D Grid DP", big:"O(m·n)",
    code:`m, n = len(grid), len(grid[0])
dp = grid[0][:]
for j in range(1, n): dp[j] += dp[j-1]
for i in range(1, m):
    dp[0] += grid[i][0]
    for j in range(1, n):
        dp[j] = grid[i][j] + min(dp[j], dp[j-1])
return dp[-1]` },
  { front:"Length of the longest increasing subsequence.",
    pattern:"Patience sorting + binary search", big:"O(n log n)",
    code:`import bisect
tails = []
for x in nums:
    i = bisect.bisect_left(tails, x)
    if i == len(tails): tails.append(x)
    else: tails[i] = x
return len(tails)` },
  { front:"Min edits to turn string A into string B.",
    pattern:"Edit Distance (2D table)", big:"O(m·n)",
    code:`m, n = len(a), len(b)
dp = [[0]*(n+1) for _ in range(m+1)]
for i in range(m+1): dp[i][0] = i
for j in range(n+1): dp[0][j] = j
for i in range(1, m+1):
    for j in range(1, n+1):
        if a[i-1]==b[j-1]: dp[i][j]=dp[i-1][j-1]
        else: dp[i][j]=1+min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1])
return dp[m][n]` },
]},
{ id:"greedy", name:"Greedy & Intervals", color:"#ca8a04", cards:[
  { front:"Merge all overlapping intervals.",
    pattern:"Sort by start, extend or append", big:"O(n log n)",
    code:`intervals.sort()
out = []
for s, e in intervals:
    if out and s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])
return out` },
  { front:"Max number of non-overlapping intervals.",
    pattern:"Greedy: sort by END time", big:"O(n log n)",
    code:`intervals.sort(key=lambda x: x[1])
count = 0; end = float('-inf')
for s, e in intervals:
    if s >= end:
        count += 1; end = e
return count` },
]},
{ id:"stack", name:"Stacks", color:"#0d9488", cards:[
  { front:"Next greater element for each item / daily temperatures.",
    pattern:"Monotonic Stack", big:"O(n)",
    code:`res = [-1]*len(nums); stack = []   # indices, decreasing
for i, x in enumerate(nums):
    while stack and nums[stack[-1]] < x:
        res[stack.pop()] = x
    stack.append(i)
return res` },
  { front:"Check if brackets are balanced.",
    pattern:"Stack of open brackets", big:"O(n)",
    code:`pairs = {')':'(', ']':'[', '}':'{'}
stack = []
for c in s:
    if c in pairs:
        if not stack or stack.pop() != pairs[c]: return False
    else:
        stack.append(c)
return not stack` },
]},
{ id:"trie", name:"Trie", color:"#9333ea", cards:[
  { front:"Fast prefix search / autocomplete over a word set.",
    pattern:"Trie (prefix tree)", big:"O(L) per op",
    code:`root = {}
def insert(w):
    node = root
    for c in w: node = node.setdefault(c, {})
    node['#'] = True
def search(w, prefix=False):
    node = root
    for c in w:
        if c not in node: return False
        node = node[c]
    return True if prefix else '#' in node` },
]},
{ id:"bits", name:"Bit Manipulation", color:"#475569", cards:[
  { front:"Common bit tricks you should recall instantly.",
    pattern:"Bit manipulation", big:"O(1)",
    code:`x & (x-1)         # drop lowest set bit
x & -x            # isolate lowest set bit
x > 0 and (x & (x-1)) == 0    # power of two?
bin(x).count('1') # popcount
# single number (others appear twice):
from functools import reduce
reduce(lambda a,b: a^b, nums)` },
]},
];
