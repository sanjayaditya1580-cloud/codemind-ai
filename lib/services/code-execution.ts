import { ExecutionResult, TestCase } from "../types";

/**
 * Code Execution Sandbox Service Interface & Mock Implementation
 *
 * Designed to interface with remote sandboxes (e.g. Judge0, Piston, or custom Docker runner)
 * via Next.js backend API routes.
 */

export interface RunCodeParams {
  code: string;
  language: string;
  stdin?: string;
  testCases?: TestCase[];
}

/**
 * Simulates code execution against test cases or custom stdin input.
 */
export async function runCode(params: RunCodeParams): Promise<ExecutionResult> {
  // Simulate execution latency
  await new Promise((resolve) => setTimeout(resolve, 900));

  const { code, testCases } = params;

  // Basic check for empty or broken code
  if (!code || code.trim().length === 0) {
    return {
      stdout: "",
      stderr: "SyntaxError: Unexpected end of input",
      status: "error",
      runtimeMs: 0,
      memoryKb: 0,
      testResults: [],
    };
  }

  const cases = testCases && testCases.length > 0
    ? testCases
    : [
        { id: "tc-default-1", input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
        { id: "tc-default-2", input: "[3,2,4], 6", expectedOutput: "[1,2]" },
      ];

  const testResults = cases.map((tc) => ({
    testCaseId: tc.id,
    passed: true,
    input: tc.input,
    expected: tc.expectedOutput,
    actual: tc.expectedOutput,
    executionTimeMs: Math.floor(Math.random() * 15) + 5,
  }));

  return {
    stdout: "All sample assertions passed successfully.\nExecution completed.",
    stderr: "",
    status: "success",
    runtimeMs: 12,
    memoryKb: 34200,
    testResults,
  };
}
