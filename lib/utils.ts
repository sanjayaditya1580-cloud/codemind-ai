import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { AvatarMentorState, DifficultyLevel } from "./types";

/**
 * Merges Tailwind classes conditionally and handles precedence cleanly.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number with comma separators for XP / problem counts.
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

/**
 * Returns a standardized badge/color style for difficulty levels.
 */
export function getDifficultyColor(difficulty: DifficultyLevel): {
  bg: string;
  text: string;
  border: string;
} {
  switch (difficulty) {
    case "Beginner":
      return {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
        border: "border-emerald-500/20",
      };
    case "Intermediate":
      return {
        bg: "bg-amber-500/10",
        text: "text-amber-400",
        border: "border-amber-500/20",
      };
    case "Advanced":
      return {
        bg: "bg-rose-500/10",
        text: "text-rose-400",
        border: "border-rose-500/20",
      };
    default:
      return {
        bg: "bg-slate-500/10",
        text: "text-slate-400",
        border: "border-slate-500/20",
      };
  }
}

/**
 * Returns mentor state visual configuration (glow colors, label, indicator).
 */
export function getMentorStateConfig(state: AvatarMentorState): {
  label: string;
  badgeClass: string;
  glowClass: string;
  pulseSpeed: string;
} {
  switch (state) {
    case "thinking":
      return {
        label: "Analyzing Code...",
        badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/30",
        glowClass: "shadow-[0_0_25px_rgba(245,158,11,0.35)]",
        pulseSpeed: "animate-pulse",
      };
    case "speaking":
    case "explaining":
      return {
        label: "Explaining Concept",
        badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
        glowClass: "shadow-[0_0_25px_rgba(6,182,212,0.35)]",
        pulseSpeed: "animate-pulse-subtle",
      };
    case "success":
      return {
        label: "Challenge Passed!",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        glowClass: "shadow-[0_0_25px_rgba(16,185,129,0.4)]",
        pulseSpeed: "",
      };
    case "idle":
    default:
      return {
        label: "Online & Ready",
        badgeClass: "bg-brand-violet/20 text-brand-violetLight border-brand-violet/30",
        glowClass: "shadow-[0_0_20px_rgba(139,92,246,0.25)]",
        pulseSpeed: "",
      };
  }
}

/**
 * Calculates student level and progress percentage from total XP.
 */
export function calculateLevelFromXP(totalXP: number): {
  level: number;
  currentLevelXP: number;
  xpForNextLevel: number;
  progressPercent: number;
} {
  const baseXP = 500;
  const growthMultiplier = 1.25;

  let currentLevel = 1;
  let accumulatedXP = 0;
  let nextLevelXPRequired = baseXP;

  while (totalXP >= accumulatedXP + nextLevelXPRequired) {
    accumulatedXP += nextLevelXPRequired;
    currentLevel += 1;
    nextLevelXPRequired = Math.round(baseXP * Math.pow(growthMultiplier, currentLevel - 1));
  }

  const xpIntoCurrentLevel = totalXP - accumulatedXP;
  const progressPercent = Math.min(100, Math.max(0, Math.round((xpIntoCurrentLevel / nextLevelXPRequired) * 100)));

  return {
    level: currentLevel,
    currentLevelXP: xpIntoCurrentLevel,
    xpForNextLevel: nextLevelXPRequired,
    progressPercent,
  };
}
