import { CodeAnalysisResult } from "../types";

/**
 * Code Analysis Service Interface & Mock Implementation
 *
 * Designed to be backed by static analysis tools or LLM code evaluation services.
 */

export interface AnalyzeSubmissionParams {
  code: string;
  language: string;
  challengeId?: string;
}

/**
 * Analyzes the student's submitted code for time/space complexity, clean code practices, and optimizations.
 */
export async function analyzeSubmission(params: AnalyzeSubmissionParams): Promise<CodeAnalysisResult> {
  // Simulate analysis calculation delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  const { code } = params;
  const hasMap = code.includes("Map") || code.includes("dict") || code.includes("unordered_map") || code.includes("HashMap");
  const hasNestedLoop = code.split("for").length > 2 || (code.includes("for") && code.includes("while"));

  if (hasNestedLoop && !hasMap) {
    return {
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      score: 72,
      codeQualitySummary: "Correct functional logic with quadratic time complexity. Can be optimized to linear time using auxiliary memory.",
      suggestions: [
        {
          id: "sug-1",
          type: "optimization",
          message: "Nested loops cause quadratic O(N²) time. Consider swapping the inner search with a Hash Table for O(1) lookups.",
        },
        {
          id: "sug-2",
          type: "readability",
          message: "Use descriptive variable names (e.g. `targetComplement` instead of `c`).",
        },
      ],
      mentorInsight: "Great job getting the logic to pass! To reach FAANG-level engineering standards, let's eliminate the inner loop by trading space for speed.",
    };
  }

  return {
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    score: 96,
    codeQualitySummary: "Optimal solution! Single pass linear scan with O(1) hash map operations.",
    suggestions: [
      {
        id: "sug-opt-1",
        type: "edge_case",
        message: "Consider validating that the input array has at least 2 elements at the start of the function.",
      },
    ],
    mentorInsight: "Sensational work! You've achieved optimal O(N) time efficiency with clear, clean variable semantics.",
  };
}
