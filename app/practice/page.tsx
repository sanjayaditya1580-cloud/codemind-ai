import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export default function PracticePage() {
  return (
    <RoutePlaceholder
      routePath="/practice"
      title="DSA Practice Hub & Coding Challenges"
      description="Extensive catalog of algorithmic problem sets grouped by core DSA topics: Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Graphs, Recursion, and Dynamic Programming."
      assignedTo="Developer 2 (Coding & Gamification)"
      featuresToBuild={[
        "DSA topic directory cards with problem count and user completion stats",
        "Problem filter table by difficulty (Beginner, Intermediate, Advanced), status, and tags",
        "Curated interview study lists (Top 75 LeetCode style problems, Blind 75, NeetCode 150)",
        "Daily Challenge spotlight with bonus XP multiplier",
      ]}
      suggestedAction={{
        label: "Open Two Sum Sandbox",
        href: "/challenge/two-sum",
      }}
    />
  );
}
