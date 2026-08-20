import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  max?: number;
  variant?: "violet" | "cyan" | "pink" | "gradient" | "success";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function Progress({
  value,
  max = 100,
  variant = "gradient",
  size = "md",
  showLabel = false,
  className,
  ...props
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  const barVariants = {
    violet: "bg-brand-violet shadow-[0_0_12px_rgba(139,92,246,0.5)]",
    cyan: "bg-brand-cyan shadow-[0_0_12px_rgba(6,182,212,0.5)]",
    pink: "bg-brand-pink shadow-[0_0_12px_rgba(236,72,153,0.5)]",
    success: "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]",
    gradient: "bg-gradient-to-r from-brand-violet via-brand-cyan to-brand-pinkLight shadow-[0_0_15px_rgba(139,92,246,0.4)]",
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between text-xs font-medium text-muted mb-1.5">
          <span>Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={cn(
          "w-full overflow-hidden rounded-full bg-surface-100 border border-white/5",
          sizeClasses[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            barVariants[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
