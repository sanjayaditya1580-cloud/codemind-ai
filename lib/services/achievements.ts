import { Achievement, Student, XPData } from "../types";
import { mockAchievements, mockStudent, mockXPData } from "../mock-data";
import { calculateLevelFromXP } from "../utils";

/**
 * Achievements & Gamification Service Interface & Mock Implementation
 */

/**
 * Retrieves all achievements with student progress and unlock states.
 */
export async function getUserAchievements(studentId?: string): Promise<Achievement[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockAchievements;
}

/**
 * Computes dynamic XP, current level, and next milestone.
 */
export function calculateStudentLevelData(currentXP: number): XPData {
  const { level, currentLevelXP, xpForNextLevel } = calculateLevelFromXP(currentXP);

  return {
    currentXP,
    level,
    currentLevelBaseXP: currentXP - currentLevelXP,
    nextLevelXP: currentXP + (xpForNextLevel - currentLevelXP),
    dailyEarnedXP: mockXPData.dailyEarnedXP,
    dailyGoalXP: mockXPData.dailyGoalXP,
    recentGains: mockXPData.recentGains,
  };
}

/**
 * Checks if a recent activity unlocked any pending achievements.
 */
export async function checkAchievementUnlocks(activity: {
  type: "streak" | "dsa" | "course";
  value: number;
}): Promise<Achievement[]> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return mockAchievements.filter((a) => a.completed && !a.rewardClaimed);
}

/**
 * Claims the XP reward for a completed achievement.
 */
export async function claimAchievementReward(achievementId: string): Promise<{
  success: boolean;
  xpAwarded: number;
  newStudentState: Student;
}> {
  const target = mockAchievements.find((a) => a.id === achievementId);
  const xpReward = target ? target.xpReward : 100;

  const newTotalXP = mockStudent.xp + xpReward;
  const { level } = calculateLevelFromXP(newTotalXP);

  return {
    success: true,
    xpAwarded: xpReward,
    newStudentState: {
      ...mockStudent,
      xp: newTotalXP,
      level,
    },
  };
}
