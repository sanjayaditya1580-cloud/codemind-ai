import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  tag?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  tag,
  title,
  description,
  action,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6",
        align === "center" && "text-center md:items-center",
        className
      )}
    >
      <div className={cn("space-y-1", align === "center" && "mx-auto")}>
        {tag && (
          <span className="text-label text-brand-violetLight">{tag}</span>
        )}
        <h2 className="heading-section text-white">{title}</h2>
        {description && (
          <p className="text-small text-muted max-w-2xl">{description}</p>
        )}
      </div>
      {action && <div className="flex items-center shrink-0">{action}</div>}
    </div>
  );
}
