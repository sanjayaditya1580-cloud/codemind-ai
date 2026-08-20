/**
 * Centralized TypeScript Type System for CODEMIND AI
 * Shared across the platform for frontend and future backend integrations.
 */

// ==========================================
// 1. User & Profile Models
// ==========================================

export interface Student {
  id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl?: string;
  title: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streakDays: number;
  lastActive: string;
  joinedDate: string;
  preferences: {
    theme: "dark";
    learningPace: "casual" | "moderate" | "intensive";
    preferredLanguage: "typescript" | "python" | "cpp" | "java";
    soundEffectsEnabled: boolean;
    mentorPersonality: "supportive" | "socratic" | "concise";
  };
}

export interface XPData {
  currentXP: number;
  level: number;
  currentLevelBaseXP: number;
  nextLevelXP: number;
  dailyEarnedXP: number;
  dailyGoalXP: number;
  recentGains: {
    id: string;
    reason: string;
    amount: number;
    timestamp: string;
  }[];
}

export interface LearningProgress {
  userId: string;
  coursesEnrolled: number;
  coursesCompleted: number;
  lessonsCompleted: number;
  challengesSolved: number;
  totalTimeSpentMinutes: number;
  courseProgress: Record<string, {
    completedLessonIds: string[];
    completedChallengeIds: string[];
    percentComplete: number;
    lastAccessed: string;
  }>;
}

// ==========================================
// 2. Curriculum & Course Models
// ==========================================

export type CourseCategory =
  | "Fundamentals"
  | "Core CS"
  | "DSA"
  | "Systems"
  | "Software Craft"
  | "Career";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface LessonSummary {
  id: string;
  title: string;
  slug: string;
  durationMinutes: number;
  isCompleted?: boolean;
  isLocked?: boolean;
  type: "concept" | "interactive_code" | "quiz" | "challenge";
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: LessonSummary[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: CourseCategory;
  difficulty: DifficultyLevel;
  iconName: string;
  estimatedHours: number;
  totalModules: number;
  totalLessons: number;
  tags: string[];
  modules?: Module[];
  prerequisites?: string[];
  colorGradient: {
    from: string;
    to: string;
  };
}

export interface LessonContentSection {
  id: string;
  type: "markdown" | "code_snippet" | "callout" | "visual_diagram";
  heading?: string;
  content: string;
  language?: string;
  calloutType?: "tip" | "warning" | "mentor_note" | "insight";
}

export interface Lesson {
  id: string;
  moduleId: string;
  courseId: string;
  title: string;
  description: string;
  durationMinutes: number;
  difficulty: DifficultyLevel;
  sections: LessonContentSection[];
  interactivePrompt?: {
    instructions: string;
    starterCode: string;
    language: string;
    solutionCode: string;
    hints: string[];
  };
  keyTakeaways: string[];
  nextLessonId?: string;
  prevLessonId?: string;
}

// ==========================================
// 3. Coding Challenge & Sandbox Models
// ==========================================

export type DSATopic =
  | "Arrays"
  | "Strings"
  | "Linked Lists"
  | "Stacks"
  | "Queues"
  | "Trees"
  | "Graphs"
  | "Recursion"
  | "Dynamic Programming"
  | "Sorting & Searching"
  | "Bit Manipulation";

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  explanation?: string;
}

export interface Challenge {
  id: string;
  slug: string;
  title: string;
  topic: DSATopic;
  difficulty: DifficultyLevel;
  tags: string[];
  description: string;
  constraints: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode: {
    typescript: string;
    python: string;
    cpp: string;
    java: string;
  };
  testCases: TestCase[];
  timeLimitMs: number;
  memoryLimitMb: number;
  hints: string[];
  xpReward: number;
}

export interface Submission {
  id: string;
  challengeId: string;
  userId: string;
  code: string;
  language: string;
  status: "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Runtime Error" | "Compilation Error";
  passedTestCases: number;
  totalTestCases: number;
  runtimeMs: number;
  memoryKb: number;
  timestamp: string;
  feedback?: string;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  status: "success" | "error" | "timeout";
  runtimeMs: number;
  memoryKb: number;
  testResults: {
    testCaseId: string;
    passed: boolean;
    input: string;
    expected: string;
    actual: string;
    executionTimeMs: number;
  }[];
}

export interface CodeAnalysisResult {
  timeComplexity: string;
  spaceComplexity: string;
  score: number; // 0 - 100
  codeQualitySummary: string;
  suggestions: {
    id: string;
    type: "optimization" | "style" | "readability" | "edge_case";
    line?: number;
    message: string;
    suggestedFix?: string;
  }[];
  mentorInsight: string;
}

// ==========================================
// 4. Gamification & Achievements
// ==========================================

export type BadgeRarity = "Common" | "Rare" | "Epic" | "Legendary";

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: BadgeRarity;
  unlockedAt?: string;
  isUnlocked: boolean;
  category: "streak" | "dsa" | "courses" | "speed" | "mastery";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  badge: Badge;
  currentProgress: number;
  targetProgress: number;
  xpReward: number;
  completed: boolean;
  rewardClaimed: boolean;
}

// ==========================================
// 5. Analytics & Performance
// ==========================================

export interface SkillMetric {
  skillName: string;
  category: string;
  proficiencyLevel: number; // 0 - 100
  problemsSolved: number;
  accuracyRate: number; // 0 - 100
}

export interface PerformanceMetric {
  totalSubmissions: number;
  acceptanceRate: number;
  activeStreak: number;
  bestStreak: number;
  dsaMasteryScore: number;
  skillMetrics: SkillMetric[];
  weeklyActivity: {
    day: string;
    date: string;
    submissions: number;
    hoursLearned: number;
    xpEarned: number;
  }[];
}

// ==========================================
// 6. AI Mentor & Conversation
// ==========================================

export type AvatarMentorState = "idle" | "thinking" | "speaking" | "explaining" | "success";

export interface ChatMessage {
  id: string;
  sender: "student" | "mentor" | "system";
  content: string;
  timestamp: string;
  codeContext?: {
    snippet: string;
    language: string;
  };
  suggestedActions?: {
    id: string;
    label: string;
    actionType: "hint" | "explain_step" | "optimize" | "show_example";
  }[];
}

export interface AIResponse {
  messageId: string;
  content: string;
  mentorState: AvatarMentorState;
  codeExplanation?: {
    summary: string;
    stepByStep: string[];
    conceptPillars: string[];
  };
  recommendedNextSteps?: string[];
}

export interface Recommendation {
  id: string;
  type: "course" | "challenge" | "review" | "interview_prep";
  title: string;
  reason: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  actionUrl: string;
  tag: string;
}
