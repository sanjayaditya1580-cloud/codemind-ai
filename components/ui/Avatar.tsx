import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: "sm" | "md" | "lg" | "xl";
  status?: "online" | "idle" | "busy" | "offline";
}

export function Avatar({
  src,
  alt = "Avatar",
  fallbackText = "CM",
  size = "md",
  status,
  className,
  ...props
}: AvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
    xl: "h-20 w-20 text-xl font-bold",
  };

  const statusColors = {
    online: "bg-emerald-400 border-surface-200",
    idle: "bg-amber-400 border-surface-200",
    busy: "bg-rose-500 border-surface-200",
    offline: "bg-slate-500 border-surface-200",
  };

  return (
    <div className={cn("relative inline-block", className)} {...props}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full overflow-hidden border border-white/15 bg-surface-50 text-white font-medium shadow-md",
          sizeClasses[size]
        )}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <span className="gradient-text-violet select-none">{fallbackText}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2",
            statusColors[status]
          )}
        />
      )}
    </div>
  );
}
