import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export default function DashboardPage() {
  return (
    <RoutePlaceholder
      routePath="/dashboard"
      title="Student Learning Dashboard"
      description="Centralized student dashboard showing overall learning progress, daily streak, active course roadmap, recent XP gains, and smart recommendations from Kizuna AI."
      assignedTo="Shared Foundation"
      featuresToBuild={[
        "Student profile header with Level 8 progress bar and 14-day streak flame",
        "Active Courses widget with resume lesson CTA (Data Structures 65% complete)",
        "Daily Goal Tracker (350 / 500 XP earned today)",
        "Kizuna AI Recommendation Panel (Next challenge & concept review suggestions)",
        "Recent activity timeline with submissions and achievements unlocked",
      ]}
      suggestedAction={{
        label: "Go to Course Catalog",
        href: "/learn",
      }}
    />
  );
}
