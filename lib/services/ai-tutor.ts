import { AIResponse, AvatarMentorState, ChatMessage } from "../types";
import { mockChatMessages } from "../mock-data";

/**
 * AI Tutor Service Interface & Mock Implementation
 *
 * Designed to be swapped seamlessly with real backend LLM endpoints
 * (e.g. OpenAI / Anthropic / Gemini streaming via Next.js API Routes).
 */

export interface AskAITutorParams {
  studentQuery: string;
  codeContext?: {
    code: string;
    language: string;
  };
  challengeId?: string;
  lessonId?: string;
  conversationHistory?: ChatMessage[];
}

export interface MentorHintResponse {
  hintLevel: number;
  hintText: string;
  state: AvatarMentorState;
}

/**
 * Asynchronously asks the educational AI mentor for guidance, hints, or concept breakdowns.
 */
export async function askAITutor(params: AskAITutorParams): Promise<AIResponse> {
  // Simulate network latency for realistic UX
  await new Promise((resolve) => setTimeout(resolve, 800));

  const queryLower = params.studentQuery.toLowerCase();

  let content = "That's a thoughtful question! Let's break this down systematically from first principles.";
  let mentorState: AvatarMentorState = "speaking";
  let stepByStep: string[] = [
    "Identify the core constraint (e.g., time vs space trade-off).",
    "Select the optimal data structure that satisfies constant-time lookups.",
    "Formulate edge cases (empty input, duplicates, negative numbers).",
  ];

  if (queryLower.includes("hint") || queryLower.includes("stuck")) {
    mentorState = "explaining";
    content = "Here is a gentle nudge: Consider using a Hash Map to store previously visited elements. As you iterate through the array, check if your target complement `(target - current)` is already in the map!";
    stepByStep = [
      "Initialize an empty map `seen`.",
      "For each element `num` at index `i`, compute `complement = target - num`.",
      "If `seen.has(complement)`, return `[seen.get(complement), i]`.",
      "Otherwise, record `seen.set(num, i)` and continue.",
    ];
  } else if (queryLower.includes("complexity") || queryLower.includes("big o") || queryLower.includes("time")) {
    mentorState = "explaining";
    content = "The optimal algorithm runs in **O(N) Time Complexity** (single pass through N elements) and **O(N) Space Complexity** (to store up to N entries in the hash table).";
    stepByStep = [
      "Time: Each lookup and insertion in a Hash Table is O(1) on average.",
      "Space: In the worst case (no solution found until the end), the map stores N elements.",
    ];
  } else if (queryLower.includes("error") || queryLower.includes("bug") || queryLower.includes("failed")) {
    mentorState = "thinking";
    content = "Let's inspect the call stack: Make sure your index bounds check happens before accessing array indices, and ensure your base condition returns when the array pointer exceeds the length.";
  }

  return {
    messageId: `ai-resp-${Date.now()}`,
    content,
    mentorState,
    codeExplanation: {
      summary: "Algorithmic breakdown focused on efficiency and clean state tracking.",
      stepByStep,
      conceptPillars: ["Hash Tables", "Time-Space Tradeoff", "Invariant Maintenance"],
    },
    recommendedNextSteps: [
      "Try writing the solution in the editor",
      "Run sample test cases",
      "Analyze edge cases with zero/negative integers",
    ],
  };
}

/**
 * Retrieves the initial greeting conversation for a specific challenge or lesson.
 */
export async function getInitialMentorGreeting(contextTitle?: string): Promise<ChatMessage[]> {
  if (contextTitle) {
    return [
      {
        id: "msg-init",
        sender: "mentor",
        content: `Kon'nichiwa! I am your CODEMIND AI mentor. We are working on **${contextTitle}**. Let me know whenever you'd like a hint, an explanation of the core concept, or code review!`,
        timestamp: "Just now",
        suggestedActions: [
          { id: "act-1", label: "Give me an approach overview", actionType: "hint" },
          { id: "act-2", label: "What is the expected complexity?", actionType: "explain_step" },
        ],
      },
    ];
  }
  return mockChatMessages;
}
