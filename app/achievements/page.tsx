import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export default function AchievementsPage() {
  return (
    <RoutePlaceholder
      routePath="/achievements"
      title="Achievements, Badges & XP Progression"
      description="Trophies, unlockable developer badges, milestone rewards, and global level leaderboard."
      assignedTo="Developer 2 (Coding & Gamification)"
      featuresToBuild={[
        "Badge showcase grid categorized by Streak, DSA Mastery, Speed, and Course Completion",
        "Rarity tiers (Common, Rare, Epic, Legendary) with custom glowing border treatments",
        "XP Level progression ladder (Current Level 8 &bull; 4,250 / 5,000 XP to Level 9)",
        "Claim reward modal with confetti animation and XP sound effects",
      ]}
      suggestedAction={{
        label: "Return to Dashboard",
        href: "/dashboard",
      }}
    />
  );
}
