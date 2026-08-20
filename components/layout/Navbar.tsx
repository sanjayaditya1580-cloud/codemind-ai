"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  BookOpen,
  Terminal,
  Flame,
  BarChart3,
  Award,
  Menu,
  X,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockStudent } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/Avatar";
import { MobileNav } from "./MobileNav";

export const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: Zap },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Terminal },
  { href: "/performance", label: "Performance", icon: BarChart3 },
  { href: "/achievements", label: "Achievements", icon: Award },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-surface-200/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand Wordmark & Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5 transition-transform active:scale-98">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-violet to-brand-cyan/80 p-0.5 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-background">
                <Code2 className="h-5 w-5 text-brand-violetLight group-hover:text-brand-cyanLight transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white font-sans">
                  CODEMIND
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-violet/30 text-brand-violetLight border border-brand-violet/40">
                  AI
                </span>
              </div>
              <span className="text-[10px] text-muted tracking-wider uppercase font-semibold">
                Engineering Mentor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 ml-4" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150",
                    isActive
                      ? "bg-brand-violet/15 text-white font-semibold border border-brand-violet/30 shadow-[0_0_12px_rgba(139,92,246,0.15)]"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-brand-cyan" : "text-muted")} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Area & Live Stats */}
        <div className="hidden sm:flex items-center gap-3.5">
          {/* Daily Streak */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Flame className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{mockStudent.streakDays}d Streak</span>
          </div>

          {/* Level & XP */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-100 border border-white/10 text-xs">
            <div className="flex items-center gap-1 text-brand-violetLight font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Lv. {mockStudent.level}</span>
            </div>
            <div className="h-3 w-px bg-white/15" />
            <span className="text-slate-300 font-mono">{mockStudent.xp} XP</span>
          </div>

          {/* Student Avatar */}
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Avatar fallbackText="AV" size="sm" status="online" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="flex md:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        currentPath={pathname}
      />
    </header>
  );
}
