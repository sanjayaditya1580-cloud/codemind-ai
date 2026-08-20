"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockStudent } from "@/lib/mock-data";
import { NAV_LINKS } from "./Navbar";
import { fadeIn } from "@/lib/animations";

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileNav({ isOpen, onClose, currentPath }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="md:hidden border-b border-white/10 bg-surface-200/95 backdrop-blur-2xl px-4 py-5"
        >
          {/* Quick User Stats in Mobile Menu */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-surface-100/90 border border-white/10 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">{mockStudent.name}</span>
              <span className="text-[10px] text-muted font-mono">Lv. {mockStudent.level}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                <Flame className="h-3.5 w-3.5 fill-amber-400" />
                <span>{mockStudent.streakDays}d</span>
              </div>
              <div className="flex items-center gap-1 text-brand-violetLight text-xs font-mono">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{mockStudent.xp} XP</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-violet/20 text-white font-semibold border border-brand-violet/30"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-brand-cyan" : "text-muted")} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
