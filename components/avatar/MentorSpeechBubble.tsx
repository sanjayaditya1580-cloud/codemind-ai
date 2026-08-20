"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AvatarMentorState } from "@/lib/types";
import { getMentorStateConfig } from "@/lib/utils";
import { fadeIn } from "@/lib/animations";

export interface MentorSpeechBubbleProps {
  state: AvatarMentorState;
  message?: string;
  suggestedPrompts?: string[];
  onPromptClick?: (prompt: string) => void;
  className?: string;
}

export function MentorSpeechBubble({
  state,
  message = "Ready to code! Ask me anything about this topic or request an algorithm hint.",
  suggestedPrompts,
  onPromptClick,
  className,
}: MentorSpeechBubbleProps) {
  const config = getMentorStateConfig(state);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state + message}
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full space-y-3"
      >
        {/* Mentor Message Container */}
        <div className="relative rounded-xl border border-white/10 bg-surface-100/90 p-4 shadow-xl backdrop-blur-md">
          {/* Status Chip */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
              <span className="text-xs font-semibold text-white tracking-wide">
                KIZUNA AI <span className="text-muted font-normal">| Mentor</span>
              </span>
            </div>
            <span className={`text-[11px] px-2 py-0.5 rounded-full border ${config.badgeClass}`}>
              {config.label}
            </span>
          </div>

          {/* Body */}
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed space-y-2">
            <p>{message}</p>
          </div>

          {/* Quick Action Chips */}
          {suggestedPrompts && suggestedPrompts.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap gap-1.5">
              {suggestedPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => onPromptClick?.(prompt)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-surface-50 hover:bg-brand-violet/20 hover:border-brand-violet/40 hover:text-white text-slate-300 px-2.5 py-1 rounded-md border border-white/10 transition-all duration-150 active:scale-95"
                >
                  <Sparkles className="h-3 w-3 text-brand-cyan" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
