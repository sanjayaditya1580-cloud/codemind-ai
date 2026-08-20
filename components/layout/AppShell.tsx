import React from "react";
import { Navbar } from "./Navbar";

export interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground selection:bg-brand-violet selection:text-white">
      {/* Background Ambient Glow Accents */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-violet/10 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -left-40 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 -right-40 w-[700px] h-[700px] bg-brand-pink/5 rounded-full blur-[180px]" />
      </div>

      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 container mx-auto px-4 sm:px-6 py-6 md:py-8">
        {children}
      </main>

      {/* Modern Developer Platform Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-surface-300/60 py-6 text-center text-xs text-muted backdrop-blur-md">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">CODEMIND AI</span>
            <span>—</span>
            <span>AI-Powered Software Engineering Education Platform</span>
          </div>
          <p className="text-[11px] text-muted">
            Built for Hackathon &bull; Modular 2-Developer Architecture
          </p>
        </div>
      </footer>
    </div>
  );
}
