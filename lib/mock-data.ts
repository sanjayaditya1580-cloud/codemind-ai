import {
  Student,
  Course,
  Lesson,
  Challenge,
  Achievement,
  PerformanceMetric,
  ChatMessage,
  LearningProgress,
  XPData,
  Recommendation,
} from "./types";

// ==========================================
// 1. Mock Student Profile
// ==========================================

export const mockStudent: Student = {
  id: "student-101",
  name: "Alex Vance",
  username: "alex_coder",
  email: "alex.vance@codemind.ai",
  title: "Algorithms Apprentice (Level 8)",
  level: 8,
  xp: 4250,
  xpToNextLevel: 5000,
  streakDays: 14,
  lastActive: "2026-08-20T18:00:00.000Z",
  joinedDate: "2026-06-15T09:00:00.000Z",
  preferences: {
    theme: "dark",
    learningPace: "moderate",
    preferredLanguage: "typescript",
    soundEffectsEnabled: true,
    mentorPersonality: "supportive",
  },
};

export const mockXPData: XPData = {
  currentXP: 4250,
  level: 8,
  currentLevelBaseXP: 3800,
  nextLevelXP: 5000,
  dailyEarnedXP: 350,
  dailyGoalXP: 500,
  recentGains: [
    {
      id: "gain-1",
      reason: "Solved: Two Sum (Optimal O(N))",
      amount: 100,
      timestamp: "10 minutes ago",
    },
    {
      id: "gain-2",
      reason: "Completed Lesson: Binary Search Fundamentals",
      amount: 150,
      timestamp: "1 hour ago",
    },
    {
      id: "gain-3",
      reason: "Daily 14-Day Streak Bonus",
      amount: 100,
      timestamp: "Today at 09:00 AM",
    },
  ],
};

// ==========================================
// 2. Mock 10 Core Courses
// ==========================================

export const mockCourses: Course[] = [
  {
    id: "prog-fundamentals",
    slug: "programming-fundamentals",
    title: "Programming Fundamentals",
    shortDescription: "Master control flow, functions, memory model, and problem-solving basics.",
    fullDescription: "A rock-solid foundation for aspiring software engineers. Understand variables, pointers, data types, scope, and algorithmic thinking with modern paradigms.",
    category: "Fundamentals",
    difficulty: "Beginner",
    iconName: "Terminal",
    estimatedHours: 18,
    totalModules: 5,
    totalLessons: 24,
    tags: ["Syntax", "Memory", "Functions", "Control Flow"],
    colorGradient: { from: "#3b82f6", to: "#06b6d4" },
  },
  {
    id: "oop-mastery",
    slug: "object-oriented-programming",
    title: "Object-Oriented Programming",
    shortDescription: "Encapsulation, inheritance, polymorphism, design patterns, and clean SOLID code.",
    fullDescription: "Learn to design maintainable, modular software architectures using real-world object-oriented paradigms, interface segregation, and design patterns.",
    category: "Software Craft",
    difficulty: "Intermediate",
    iconName: "Boxes",
    estimatedHours: 22,
    totalModules: 6,
    totalLessons: 28,
    tags: ["SOLID", "Design Patterns", "Polymorphism", "Abstraction"],
    colorGradient: { from: "#8b5cf6", to: "#6366f1" },
  },
  {
    id: "data-structures",
    slug: "data-structures",
    title: "Data Structures",
    shortDescription: "Arrays, Linked Lists, Trees, Graphs, Hash Tables, Heaps and their trade-offs.",
    fullDescription: "Deep dive into contiguous vs node-based memory layouts, collision resolution in hash tables, balanced BSTs, graphs, and amortized complexity.",
    category: "DSA",
    difficulty: "Intermediate",
    iconName: "Network",
    estimatedHours: 35,
    totalModules: 9,
    totalLessons: 42,
    tags: ["Arrays", "Trees", "Graphs", "Hash Maps"],
    colorGradient: { from: "#8b5cf6", to: "#ec4899" },
  },
  {
    id: "algorithms",
    slug: "algorithms",
    title: "Algorithms",
    shortDescription: "Sorting, divide-and-conquer, greedy algorithms, and dynamic programming mastery.",
    fullDescription: "Understand algorithmic efficiency from first principles. Prove time and space bounds using Big-O, master recurrence relations, and optimize solutions.",
    category: "DSA",
    difficulty: "Advanced",
    iconName: "Cpu",
    estimatedHours: 40,
    totalModules: 10,
    totalLessons: 48,
    tags: ["Dynamic Programming", "Divide & Conquer", "Greedy", "Graph Search"],
    colorGradient: { from: "#ec4899", to: "#f43f5e" },
  },
  {
    id: "dbms",
    slug: "dbms",
    title: "DBMS",
    shortDescription: "Relational models, SQL, indexing (B-Trees), ACID transactions, and normalization.",
    fullDescription: "Learn how relational databases store data on disk, execute query plans, manage buffer pools, handle concurrent transactions with WAL, and prevent anomalies.",
    category: "Systems",
    difficulty: "Intermediate",
    iconName: "Database",
    estimatedHours: 26,
    totalModules: 6,
    totalLessons: 30,
    tags: ["SQL", "ACID", "B-Trees", "Indexing", "Transactions"],
    colorGradient: { from: "#06b6d4", to: "#10b981" },
  },
  {
    id: "operating-systems",
    slug: "operating-systems",
    title: "Operating Systems",
    shortDescription: "Processes, threads, CPU scheduling, virtual memory, paging, and synchronization.",
    fullDescription: "Uncover how the OS bridges hardware and software. Explore context switching, semaphores, mutexes, page replacement, and file system inodes.",
    category: "Systems",
    difficulty: "Advanced",
    iconName: "Layers",
    estimatedHours: 32,
    totalModules: 8,
    totalLessons: 36,
    tags: ["Concurrency", "Virtual Memory", "Paging", "Deadlocks"],
    colorGradient: { from: "#f59e0b", to: "#ef4444" },
  },
  {
    id: "computer-networks",
    slug: "computer-networks",
    title: "Computer Networks",
    shortDescription: "OSI stack, TCP/IP handshake, DNS, HTTP/2 & HTTP/3, TLS security, and routing.",
    fullDescription: "Understand packet transmission across the internet. Master transport layer flow control, sliding window protocol, congestion control, and modern web networking.",
    category: "Systems",
    difficulty: "Intermediate",
    iconName: "Globe",
    estimatedHours: 24,
    totalModules: 6,
    totalLessons: 28,
    tags: ["TCP/IP", "HTTP/3", "Sockets", "TLS/SSL", "Routing"],
    colorGradient: { from: "#06b6d4", to: "#3b82f6" },
  },
  {
    id: "git-github",
    slug: "git-github",
    title: "Git & GitHub",
    shortDescription: "Version control internals (DAGs), branching strategies, rebase, and CI/CD pipelines.",
    fullDescription: "Demystify Git by exploring its content-addressable object store (blobs, trees, commits). Master interactive rebasing, merge conflict resolution, and collaborative workflows.",
    category: "Software Craft",
    difficulty: "Beginner",
    iconName: "GitBranch",
    estimatedHours: 14,
    totalModules: 4,
    totalLessons: 18,
    tags: ["Git Internals", "Rebase", "Pull Requests", "CI/CD"],
    colorGradient: { from: "#f97316", to: "#ea580c" },
  },
  {
    id: "software-engineering",
    slug: "software-engineering",
    title: "Software Engineering",
    shortDescription: "System design basics, testing methodologies, API architecture, and scalable code.",
    fullDescription: "Best practices for writing production-grade software: unit and integration testing, microservices vs monoliths, REST & GraphQL APIs, and observability.",
    category: "Software Craft",
    difficulty: "Intermediate",
    iconName: "Code",
    estimatedHours: 28,
    totalModules: 7,
    totalLessons: 32,
    tags: ["System Design", "TDD", "REST APIs", "Microservices"],
    colorGradient: { from: "#8b5cf6", to: "#06b6d4" },
  },
  {
    id: "interview-prep",
    slug: "interview-preparation",
    title: "Interview Preparation",
    shortDescription: "Top 100 FAANG coding patterns, behavioral STAR method, and mock technical rounds.",
    fullDescription: "Targeted preparation for technical software engineering interviews. Learn how to communicate your thought process, identify patterns instantly, and handle edge cases with poise.",
    category: "Career",
    difficulty: "Advanced",
    iconName: "Sparkles",
    estimatedHours: 45,
    totalModules: 10,
    totalLessons: 60,
    tags: ["FAANG", "Patterns", "Mock Interviews", "System Design"],
    colorGradient: { from: "#ec4899", to: "#8b5cf6" },
  },
];

// ==========================================
// 3. Mock DSA Topics & Challenges
// ==========================================

export const mockDSATopics = [
  { name: "Arrays", count: 42, icon: "LayoutGrid" },
  { name: "Strings", count: 35, icon: "Type" },
  { name: "Linked Lists", count: 28, icon: "Link" },
  { name: "Stacks", count: 20, icon: "Layers" },
  { name: "Queues", count: 18, icon: "ListOrdered" },
  { name: "Trees", count: 38, icon: "GitFork" },
  { name: "Graphs", count: 34, icon: "Share2" },
  { name: "Recursion", count: 22, icon: "Repeat" },
  { name: "Dynamic Programming", count: 45, icon: "Zap" },
];

export const mockChallenges: Challenge[] = [
  {
    id: "two-sum",
    slug: "two-sum",
    title: "Two Sum",
    topic: "Arrays",
    difficulty: "Beginner",
    tags: ["Array", "Hash Table", "Two Pointers"],
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
    ],
    starterCode: {
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your optimal O(N) solution using a Hash Map\n  const seen = new Map<number, number>();\n  \n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (seen.has(complement)) {\n      return [seen.get(complement)!, i];\n    }\n    seen.set(nums[i], i);\n  }\n  \n  return [];\n}`,
      python: `def twoSum(nums: list[int], target: int) -> list[int]:\n    # Write your solution\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []`,
      cpp: `#include <vector>\n#include <unordered_map>\n\nstd::vector<int> twoSum(std::vector<int>& nums, int target) {\n    std::unordered_map<int, int> seen;\n    for (int i = 0; i < nums.size(); ++i) {\n        int comp = target - nums[i];\n        if (seen.find(comp) != seen.end()) {\n            return {seen[comp], i};\n        }\n        seen[nums[i]] = i;\n    }\n    return {};\n}`,
      java: `import java.util.HashMap;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        HashMap<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (seen.containsKey(comp)) {\n                return new int[] { seen.get(comp), i };\n            }\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`,
    },
    testCases: [
      {
        id: "tc-1",
        input: "[2,7,11,15], 9",
        expectedOutput: "[0,1]",
      },
      {
        id: "tc-2",
        input: "[3,2,4], 6",
        expectedOutput: "[1,2]",
      },
      {
        id: "tc-3",
        input: "[3,3], 6",
        expectedOutput: "[0,1]",
        isHidden: true,
      },
    ],
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    hints: [
      "A brute force approach checks every pair in O(N^2) time. Can we do better with auxiliary space?",
      "Try storing each number's value and index into a Hash Map as you iterate.",
      "Check if `target - current_number` already exists in the map before inserting!",
    ],
    xpReward: 100,
  },
  {
    id: "valid-parentheses",
    slug: "valid-parentheses",
    title: "Valid Parentheses",
    topic: "Stacks",
    difficulty: "Beginner",
    tags: ["Stack", "String"],
    description: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid. Open brackets must be closed by the same type and in the correct order.",
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only '()[]{}'."],
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    starterCode: {
      typescript: `function isValid(s: string): boolean {\n  const stack: string[] = [];\n  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };\n  \n  for (const char of s) {\n    if (char in pairs) {\n      if (stack.pop() !== pairs[char]) return false;\n    } else {\n      stack.push(char);\n    }\n  }\n  return stack.length === 0;\n}`,
      python: `def isValid(s: str) -> bool:\n    stack = []\n    pairs = {')': '(', '}': '{', ']': '['}\n    for char in s:\n        if char in pairs:\n            if not stack or stack.pop() != pairs[char]:\n                return False\n        else:\n            stack.append(char)\n    return len(stack) == 0`,
      cpp: `#include <string>\n#include <stack>\n\nbool isValid(std::string s) {\n    std::stack<char> st;\n    for (char c : s) {\n        if (c == '(' || c == '{' || c == '[') st.push(c);\n        else {\n            if (st.empty()) return false;\n            if (c == ')' && st.top() != '(') return false;\n            if (c == '}' && st.top() != '{') return false;\n            if (c == ']' && st.top() != '[') return false;\n            st.pop();\n        }\n    }\n    return st.empty();\n}`,
      java: `import java.util.Stack;\n\nclass Solution {\n    public boolean isValid(String s) {\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') stack.push(')');\n            else if (c == '{') stack.push('}');\n            else if (c == '[') stack.push(']');\n            else if (stack.isEmpty() || stack.pop() != c) return false;\n        }\n        return stack.isEmpty();\n    }\n}`,
    },
    testCases: [
      { id: "tc-1", input: '"()"', expectedOutput: "true" },
      { id: "tc-2", input: '"()[]{}"', expectedOutput: "true" },
      { id: "tc-3", input: '"([)]"', expectedOutput: "false" },
    ],
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    hints: [
      "Last-in, first-out behavior makes a Stack the ideal data structure.",
      "Push expected closing brackets or matching openings as you scan the characters.",
    ],
    xpReward: 120,
  },
  {
    id: "reverse-linked-list",
    slug: "reverse-linked-list",
    title: "Reverse Linked List",
    topic: "Linked Lists",
    difficulty: "Intermediate",
    tags: ["Linked List", "Recursion", "Pointers"],
    description: "Given the `head` of a singly linked list, reverse the list, and return the reversed list head. Solve it iteratively and recursively.",
    constraints: ["Number of nodes is between 0 and 5000", "-5000 <= Node.val <= 5000"],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "head = [1,2]", output: "[2,1]" },
    ],
    starterCode: {
      typescript: `class ListNode {\n  val: number;\n  next: ListNode | null;\n  constructor(val?: number, next?: ListNode | null) {\n    this.val = (val===undefined ? 0 : val);\n    this.next = (next===undefined ? null : next);\n  }\n}\n\nfunction reverseList(head: ListNode | null): ListNode | null {\n  let prev: ListNode | null = null;\n  let current = head;\n  while (current !== null) {\n    const nextTemp = current.next;\n    current.next = prev;\n    prev = current;\n    current = nextTemp;\n  }\n  return prev;\n}`,
      python: `class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverseList(head: ListNode | None) -> ListNode | None:\n    prev = None\n    curr = head\n    while curr:\n        next_temp = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_temp\n    return prev`,
      cpp: `struct ListNode {\n    int val;\n    ListNode *next;\n    ListNode(int x) : val(x), next(nullptr) {}\n};\n\nListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    ListNode* curr = head;\n    while (curr) {\n        ListNode* nextTemp = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nextTemp;\n    }\n    return prev;\n}`,
      java: `public class ListNode {\n    int val;\n    ListNode next;\n    ListNode(int x) { val = x; }\n}\n\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode nextTemp = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        return prev;\n    }\n}`,
    },
    testCases: [
      { id: "tc-1", input: "[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]" },
      { id: "tc-2", input: "[1,2]", expectedOutput: "[2,1]" },
      { id: "tc-3", input: "[]", expectedOutput: "[]" },
    ],
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    hints: [
      "Keep track of three pointers: `prev`, `curr`, and `next`.",
      "Be careful not to lose the pointer to `curr.next` before you reassign it!",
    ],
    xpReward: 150,
  },
];

// ==========================================
// 4. Mock Sample Lesson
// ==========================================

export const mockLesson: Lesson = {
  id: "lesson-arrays-intro",
  moduleId: "mod-1",
  courseId: "data-structures",
  title: "Memory Layout of Contiguous Arrays",
  description: "Understand how sequential memory allocation enables O(1) random access and cache locality.",
  durationMinutes: 15,
  difficulty: "Beginner",
  sections: [
    {
      id: "sec-1",
      type: "markdown",
      heading: "The Foundation of Fast Memory Access",
      content: "An array is a contiguous block of memory allocated with fixed-size elements. Because each element has an identical byte size $S$, calculating the memory address of index $i$ requires only simple pointer arithmetic:\n\n$$\\text{Address}(i) = \\text{BaseAddress} + (i \\times S)$$\n\nThis simple formula is why array lookups are $O(1)$ constant time.",
    },
    {
      id: "sec-2",
      type: "callout",
      calloutType: "mentor_note",
      content: "Mentor Tip: Hardware CPU caches load entire cache lines (typically 64 bytes) at once. Contiguous arrays take full advantage of spatial locality, making linear scans significantly faster than jumping between scattered linked list nodes!",
    },
    {
      id: "sec-3",
      type: "code_snippet",
      heading: "Access vs Insertion Comparison",
      language: "typescript",
      content: `// O(1) Instant Random Access
const value = arr[42]; // Direct offset calculation

// O(N) Insertion requiring element shifts
function insertAtBeginning<T>(arr: T[], item: T): T[] {
  // Every existing item must shift right by 1 position
  for (let i = arr.length; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = item;
  return arr;
}`,
    },
  ],
  interactivePrompt: {
    instructions: "Implement a function `findMaxConsecutiveOnes` that calculates the longest continuous run of `1`s in an array in O(N) time with O(1) space.",
    starterCode: `function findMaxConsecutiveOnes(nums: number[]): number {\n  // Write your code here\n  let maxCount = 0;\n  let currentCount = 0;\n  for (const num of nums) {\n    if (num === 1) {\n      currentCount++;\n      maxCount = Math.max(maxCount, currentCount);\n    } else {\n      currentCount = 0;\n    }\n  }\n  return maxCount;\n}`,
    language: "typescript",
    solutionCode: `function findMaxConsecutiveOnes(nums: number[]): number {\n  let max = 0, curr = 0;\n  for (const n of nums) {\n    curr = n === 1 ? curr + 1 : 0;\n    if (curr > max) max = curr;\n  }\n  return max;\n}`,
    hints: ["Maintain a running counter that resets to 0 when you see a 0."],
  },
  keyTakeaways: [
    "Contiguous memory layout provides O(1) random lookup.",
    "Insertions/deletions in the middle require O(N) shifting.",
    "Spatial cache locality makes arrays extremely hardware-friendly.",
  ],
  nextLessonId: "lesson-dynamic-arrays",
};

// ==========================================
// 5. Mock Achievements & Badges
// ==========================================

export const mockAchievements: Achievement[] = [
  {
    id: "ach-1",
    title: "14-Day Code Warrior",
    description: "Maintained a 14-day continuous coding streak on CODEMIND AI.",
    badge: {
      id: "b-streak-14",
      name: "Flame of Dedication",
      description: "Unlocked for 14 continuous days of deliberate practice.",
      icon: "Flame",
      rarity: "Epic",
      unlockedAt: "2026-08-20T12:00:00.000Z",
      isUnlocked: true,
      category: "streak",
    },
    currentProgress: 14,
    targetProgress: 14,
    xpReward: 300,
    completed: true,
    rewardClaimed: true,
  },
  {
    id: "ach-2",
    title: "Recursion Whisperer",
    description: "Solve 10 recursion and divide-and-conquer challenges.",
    badge: {
      id: "b-recursion-10",
      name: "Call Stack Master",
      description: "Mastered base cases and recurrence tree visualization.",
      icon: "GitFork",
      rarity: "Rare",
      unlockedAt: "2026-08-18T15:30:00.000Z",
      isUnlocked: true,
      category: "dsa",
    },
    currentProgress: 10,
    targetProgress: 10,
    xpReward: 250,
    completed: true,
    rewardClaimed: true,
  },
  {
    id: "ach-3",
    title: "Zero-Bug Prodigy",
    description: "Pass 5 consecutive challenges on the very first submission attempt.",
    badge: {
      id: "b-first-try-5",
      name: "Zero Regression",
      description: "Delivered flawless, edge-case-proof code on initial run.",
      icon: "ShieldCheck",
      rarity: "Legendary",
      isUnlocked: false,
      category: "mastery",
    },
    currentProgress: 3,
    targetProgress: 5,
    xpReward: 500,
    completed: false,
    rewardClaimed: false,
  },
  {
    id: "ach-4",
    title: "Git Sorcerer",
    description: "Complete all Git DAG internal lessons and interactive rebase challenges.",
    badge: {
      id: "b-git-master",
      name: "Tree Re-writer",
      description: "Achieved full comprehension of Git object trees and reflogs.",
      icon: "GitMerge",
      rarity: "Common",
      unlockedAt: "2026-08-10T11:00:00.000Z",
      isUnlocked: true,
      category: "courses",
    },
    currentProgress: 18,
    targetProgress: 18,
    xpReward: 150,
    completed: true,
    rewardClaimed: true,
  },
];

// ==========================================
// 6. Mock Analytics & Performance
// ==========================================

export const mockPerformance: PerformanceMetric = {
  totalSubmissions: 148,
  acceptanceRate: 82.4,
  activeStreak: 14,
  bestStreak: 21,
  dsaMasteryScore: 785,
  skillMetrics: [
    { skillName: "Arrays & Strings", category: "DSA", proficiencyLevel: 92, problemsSolved: 48, accuracyRate: 94 },
    { skillName: "Hash Maps & Sets", category: "DSA", proficiencyLevel: 88, problemsSolved: 32, accuracyRate: 90 },
    { skillName: "Linked Lists", category: "DSA", proficiencyLevel: 84, problemsSolved: 24, accuracyRate: 88 },
    { skillName: "Binary Trees & BST", category: "DSA", proficiencyLevel: 76, problemsSolved: 22, accuracyRate: 80 },
    { skillName: "Dynamic Programming", category: "DSA", proficiencyLevel: 62, problemsSolved: 14, accuracyRate: 68 },
    { skillName: "System Architecture", category: "Systems", proficiencyLevel: 70, problemsSolved: 10, accuracyRate: 85 },
  ],
  weeklyActivity: [
    { day: "Mon", date: "Aug 14", submissions: 6, hoursLearned: 1.5, xpEarned: 220 },
    { day: "Tue", date: "Aug 15", submissions: 8, hoursLearned: 2.1, xpEarned: 310 },
    { day: "Wed", date: "Aug 16", submissions: 4, hoursLearned: 1.0, xpEarned: 160 },
    { day: "Thu", date: "Aug 17", submissions: 9, hoursLearned: 2.4, xpEarned: 380 },
    { day: "Fri", date: "Aug 18", submissions: 12, hoursLearned: 3.0, xpEarned: 490 },
    { day: "Sat", date: "Aug 19", submissions: 15, hoursLearned: 3.5, xpEarned: 580 },
    { day: "Sun", date: "Aug 20", submissions: 7, hoursLearned: 1.8, xpEarned: 350 },
  ],
};

// ==========================================
// 7. Mock Chat & AI Mentor Conversation
// ==========================================

export const mockChatMessages: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "mentor",
    content: "Kon'nichiwa, Alex! I'm your CODEMIND AI mentor. Ready to tackle **Two Sum**? Remember: we want to avoid the quadratic $O(N^2)$ brute force loop. How could a Hash Map help us search in constant time?",
    timestamp: "18:24",
    suggestedActions: [
      { id: "act-1", label: "Give me an algorithmic hint", actionType: "hint" },
      { id: "act-2", label: "Explain Space vs Time trade-off", actionType: "explain_step" },
      { id: "act-3", label: "Review Hash Map approach", actionType: "show_example" },
    ],
  },
  {
    id: "msg-2",
    sender: "student",
    content: "If I store every number in a map, can I just check `target - current` on each iteration?",
    timestamp: "18:25",
  },
  {
    id: "msg-3",
    sender: "mentor",
    content: "Exactly right! 💡 That reduces lookup time from $O(N)$ to $O(1)$ on average. You trade $O(N)$ auxiliary memory for $O(N)$ linear execution time. Try coding that inside the editor!",
    timestamp: "18:25",
  },
];

// ==========================================
// 8. Mock Recommendations
// ==========================================

export const mockRecommendations: Recommendation[] = [
  {
    id: "rec-1",
    type: "challenge",
    title: "Solve: Valid Parentheses",
    reason: "Reinforce stack LIFO concepts based on your recent Linked List progress.",
    difficulty: "Beginner",
    estimatedMinutes: 20,
    actionUrl: "/challenge/valid-parentheses",
    tag: "Next Challenge",
  },
  {
    id: "rec-2",
    type: "course",
    title: "Continue: Operating Systems — Virtual Memory",
    reason: "You completed CPU Scheduling! Paging and TLB are up next.",
    difficulty: "Advanced",
    estimatedMinutes: 30,
    actionUrl: "/learn/operating-systems",
    tag: "Active Course",
  },
  {
    id: "rec-3",
    type: "interview_prep",
    title: "FAANG Pattern: Sliding Window Primer",
    reason: "Crucial pattern frequently tested alongside Hash Maps in technical rounds.",
    difficulty: "Intermediate",
    estimatedMinutes: 25,
    actionUrl: "/practice",
    tag: "Interview Prep",
  },
];

export const mockLearningProgress: LearningProgress = {
  userId: "student-101",
  coursesEnrolled: 4,
  coursesCompleted: 1,
  lessonsCompleted: 38,
  challengesSolved: 54,
  totalTimeSpentMinutes: 1420,
  courseProgress: {
    "data-structures": {
      completedLessonIds: ["lesson-1", "lesson-2", "lesson-3"],
      completedChallengeIds: ["two-sum", "valid-parentheses"],
      percentComplete: 65,
      lastAccessed: "2026-08-20T18:00:00.000Z",
    },
  },
};
