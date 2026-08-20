"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Cpu, MessageSquare, CheckCircle2 } from "lucide-react";
import { AvatarMentorState } from "@/lib/types";
import { mentorStateVariants } from "@/lib/animations";
import { cn, getMentorStateConfig } from "@/lib/utils";

export interface AvatarMentorProps {
  state?: AvatarMentorState;
  onStateChange?: (state: AvatarMentorState) => void;
  avatarSrc?: string;
  size?: "sm" | "md" | "lg";
  showControls?: boolean;
  className?: string;
}

export function AvatarMentor({
  state = "idle",
  onStateChange,
  avatarSrc,
  size = "md",
  showControls = false,
  className,
}: AvatarMentorProps) {
  const config = getMentorStateConfig(state);

  const containerSizes = {
    sm: "w-28 h-28",
    md: "w-44 h-44",
    lg: "w-60 h-60",
  };

  const getAuraColor = () => {
    switch (state) {
      case "thinking":
        return "from-amber-500/20 via-brand-violet/20 to-transparent";
      case "speaking":
        return "from-brand-cyan/25 via-brand-violet/20 to-transparent";
      case "explaining":
        return "from-brand-violet/30 via-brand-pink/20 to-transparent";
      case "success":
        return "from-emerald-500/30 via-brand-cyan/20 to-transparent";
      case "idle":
      default:
        return "from-brand-violet/20 via-brand-cyan/10 to-transparent";
    }
  };

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {/* Mentor Holographic Visual */}
      <div className={cn("relative flex items-center justify-center select-none", containerSizes[size])}>
        {/* Dynamic Glow Aura */}
        <motion.div
          animate={{
            scale: state === "thinking" ? [1, 1.15, 1] : state === "success" ? [1, 1.25, 1.1] : [1, 1.05, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{ repeat: Infinity, duration: state === "thinking" ? 2 : 4, ease: "easeInOut" }}
          className={cn(
            "absolute inset-0 rounded-full bg-gradient-radial blur-xl transition-all duration-500",
            getAuraColor()
          )}
        />

        {/* Orbiting Particles / State Indicator Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: state === "thinking" ? 8 : 24, ease: "linear" }}
            className={cn(
              "w-full h-full rounded-full border border-dashed transition-colors duration-500",
              state === "thinking" ? "border-amber-400/40" : state === "success" ? "border-emerald-400/40" : "border-brand-violet/30"
            )}
          />
        </div>

        {/* Avatar Core Character / Abstract Hologram */}
        <motion.div
          variants={mentorStateVariants}
          animate={state}
          className={cn(
            "relative z-10 flex items-center justify-center rounded-full overflow-hidden border-2 bg-gradient-to-b from-[#18132e] to-[#0c0e18] shadow-2xl transition-all duration-300",
            size === "sm" ? "w-24 h-24" : size === "md" ? "w-36 h-36" : "w-48 h-48",
            state === "success"
              ? "border-emerald-400/60 shadow-[0_0_25px_rgba(16,185,129,0.4)]"
              : state === "thinking"
              ? "border-amber-400/60 shadow-[0_0_25px_rgba(245,158,11,0.4)]"
              : "border-brand-violet/50 shadow-[0_0_25px_rgba(139,92,246,0.35)]"
          )}
        >
          {avatarSrc ? (
            // Dedicated slot for anime character artwork asset
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarSrc}
              alt="CODEMIND AI Educational Mentor"
              className="w-full h-full object-cover"
            />
          ) : (
            // Safe futuristic anime mentor vector visualization
            <div className="relative w-full h-full flex flex-col items-center justify-center p-3">
              {/* Anime Headset & Visor Graphic */}
              <div className="relative flex flex-col items-center">
                {/* Hologram Crown/Antenna */}
                <div className="w-6 h-1 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)] mb-1" />

                {/* Cybernetic Visor / Eyes */}
                <div className="w-16 h-8 rounded-lg bg-surface-50 border border-brand-violetLight/40 flex items-center justify-around px-2 shadow-inner">
                  {state === "thinking" ? (
                    <motion.div
                      animate={{ x: [-6, 6, -6] }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                      className="w-3 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,1)]"
                    />
                  ) : state === "success" ? (
                    <div className="flex gap-2">
                      <span className="text-emerald-400 font-bold text-xs">^</span>
                      <span className="text-emerald-400 font-bold text-xs">^</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-2.5 h-3 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.9)] flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-white" />
                      </div>
                      <div className="w-2.5 h-3 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.9)] flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-white" />
                      </div>
                    </>
                  )}
                </div>

                {/* Subtle Blush / Cheeks for Anime style */}
                <div className="w-16 flex justify-between px-1 mt-1">
                  <div className="w-2 h-1 rounded-full bg-brand-pink/40" />
                  <div className="w-2 h-1 rounded-full bg-brand-pink/40" />
                </div>

                {/* Audio Wave Synthesizer (Speaking state) */}
                {state === "speaking" || state === "explaining" ? (
                  <div className="flex items-center gap-0.5 mt-1.5 h-2">
                    {[1, 2, 3, 2, 1].map((bar, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ["3px", "8px", "3px"] }}
                        transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, ease: "easeInOut" }}
                        className="w-1 rounded-full bg-brand-cyanLight"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="w-3 h-0.5 rounded-full bg-slate-400/50 mt-2" />
                )}
              </div>
            </div>
          )}

          {/* State Icon Badge Overlay */}
          <div className="absolute bottom-1.5 right-1.5 p-1 rounded-full bg-surface-200/90 border border-white/20 shadow-md">
            {state === "thinking" && <Brain className="h-3 w-3 text-amber-400 animate-spin" />}
            {state === "speaking" && <MessageSquare className="h-3 w-3 text-brand-cyan" />}
            {state === "explaining" && <Cpu className="h-3 w-3 text-brand-violetLight" />}
            {state === "success" && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
            {state === "idle" && <Sparkles className="h-3 w-3 text-brand-violetLight" />}
          </div>
        </motion.div>
      </div>

      {/* State Switcher for Developer Preview / Interactive Testing */}
      {showControls && onStateChange && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 p-1.5 rounded-lg bg-surface-100/90 border border-white/10">
          {(["idle", "thinking", "speaking", "explaining", "success"] as AvatarMentorState[]).map((st) => (
            <button
              key={st}
              onClick={() => onStateChange(st)}
              className={cn(
                "px-2 py-1 text-[11px] font-medium rounded capitalize transition-colors",
                state === st
                  ? "bg-brand-violet text-white font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
