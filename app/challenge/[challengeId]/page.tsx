import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export interface ChallengePageProps {
  params: {
    challengeId: string;
  };
}

export default function ChallengePage({ params }: ChallengePageProps) {
  const { challengeId } = params;

  return (
    <RoutePlaceholder
      routePath={`/challenge/${challengeId}`}
      title={`Coding Sandbox: ${challengeId.replace(/-/g, " ").toUpperCase()}`}
      description="Full-featured development sandbox featuring problem specifications, code editor (TypeScript, Python, C++, Java), mock test case execution, and real-time Kizuna AI mentor feedback."
      assignedTo="Developer 2 (Coding & Gamification)"
      featuresToBuild={[
        "Multi-language code editor with syntax highlighting and customizable font size",
        "Problem description tab, constraints, and example test cases",
        "Interactive test runner panel with custom input and expected vs actual diff",
        "Kizuna AI Mentor sidecar with live hint generation, complexity estimation, and bug explanations",
        "Submission modal with execution metrics (runtime ms, memory kb) and XP reward animation",
      ]}
      suggestedAction={{
        label: "View Skill Performance",
        href: "/performance",
      }}
    />
  );
}
