import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LoadingStateProps {
  message?: string;
  subMessage?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingState({
  message = "Loading experience...",
  subMessage,
  size = "md",
  className,
}: LoadingStateProps) {
  const spinnerSizes = {
    sm: "h-5 w-5",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center",
        className
      )}
    >
      <div className="relative mb-4 flex items-center justify-center">
        <div className="absolute h-12 w-12 rounded-full bg-brand-violet/20 blur-md animate-pulse" />
        <Loader2 className={cn("animate-spin text-brand-violetLight", spinnerSizes[size])} />
      </div>
      <p className="text-sm font-medium text-slate-200">{message}</p>
      {subMessage && <p className="mt-1 text-xs text-muted max-w-sm">{subMessage}</p>}
    </div>
  );
}
