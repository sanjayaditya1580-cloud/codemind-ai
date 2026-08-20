import React from "react";
import { FolderCode } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 p-10 text-center bg-surface-300/40 backdrop-blur-sm",
        className
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-surface-100 border border-white/10 text-muted shadow-inner">
        {icon || <FolderCode className="h-7 w-7 text-brand-violetLight" />}
      </div>
      <h4 className="text-base font-semibold text-white">{title}</h4>
      <p className="mt-1.5 max-w-sm text-xs text-muted leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button size="sm" variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
