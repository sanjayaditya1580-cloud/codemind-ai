import React, { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors border",
  {
    variants: {
      variant: {
        default: "border-brand-violet/30 bg-brand-violet/15 text-brand-violetLight",
        secondary: "border-white/10 bg-surface-50 text-slate-300",
        cyan: "border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyanLight",
        pink: "border-brand-pink/30 bg-brand-pink/15 text-brand-pinkLight",
        success: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
        warning: "border-amber-500/30 bg-amber-500/15 text-amber-300",
        danger: "border-rose-500/30 bg-rose-500/15 text-rose-300",
        outline: "border-white/20 bg-transparent text-slate-300",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
}

export function Badge({ className, variant, size, icon, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props}>
      {icon && <span className="inline-flex">{icon}</span>}
      {children}
    </span>
  );
}
