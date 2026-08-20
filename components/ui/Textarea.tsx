import React, { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, disabled, ...props }, ref) => {
    return (
      <div className="w-full">
        <textarea
          ref={ref}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg bg-surface-100/90 p-3.5 text-sm text-foreground placeholder:text-muted/60 border border-white/10 transition-all duration-200 resize-y min-h-[100px]",
            "focus:outline-none focus:border-brand-violet focus:ring-1 focus:ring-brand-violet focus:bg-surface-50 font-mono",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-rose-500/50 focus:border-rose-500",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
