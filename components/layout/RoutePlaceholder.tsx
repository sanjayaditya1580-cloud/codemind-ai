"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Code, CheckCircle2, Layers } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AvatarMentor } from "@/components/avatar/AvatarMentor";
import { MentorSpeechBubble } from "@/components/avatar/MentorSpeechBubble";
import { AvatarMentorState } from "@/lib/types";

export interface RoutePlaceholderProps {
  routePath: string;
  title: string;
  description: string;
  assignedTo: "Developer 1 (Learning Experience)" | "Developer 2 (Coding & Gamification)" | "Shared Foundation";
  featuresToBuild: string[];
  suggestedAction?: {
    label: string;
    href: string;
  };
}

export function RoutePlaceholder({
  routePath,
  title,
  description,
  assignedTo,
  featuresToBuild,
  suggestedAction,
}: RoutePlaceholderProps) {
  const [mentorState, setMentorState] = useState<AvatarMentorState>("idle");

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-4">
      {/* Route Identification Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="cyan" size="sm">
              <Code className="h-3 w-3" />
              <span>Route: {routePath}</span>
            </Badge>
            <Badge variant="default" size="sm">
              <Layers className="h-3 w-3" />
              <span>{assignedTo}</span>
            </Badge>
          </div>
          <h1 className="heading-page text-white tracking-tight">{title}</h1>
          <p className="text-body text-muted mt-1 max-w-3xl">{description}</p>
        </div>

        {suggestedAction && (
          <Link href={suggestedAction.href}>
            <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              {suggestedAction.label}
            </Button>
          </Link>
        )}
      </div>

      {/* Main Grid: Architecture Status & Interactive AI Mentor Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Planned Modules & Architecture Checklist */}
        <div className="lg:col-span-2 space-y-6">
          <Card variant="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Frontend Architecture Checklist</CardTitle>
                <Badge variant="success" size="sm">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Foundation Ready</span>
                </Badge>
              </div>
              <CardDescription>
                Features and modular components scheduled for this route:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {featuresToBuild.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-surface-100/60 border border-white/5 text-xs text-slate-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-violet/20 text-brand-violetLight font-mono text-[10px]">
                      {idx + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: AI Educational Mentor Preview */}
        <div className="space-y-4">
          <Card variant="gradient" className="flex flex-col items-center text-center">
            <span className="text-label text-brand-cyanLight mb-2">Interactive AI Mentor</span>
            <AvatarMentor
              state={mentorState}
              onStateChange={setMentorState}
              showControls={true}
              size="md"
            />
            <div className="mt-4 w-full text-left">
              <MentorSpeechBubble
                state={mentorState}
                message={`Welcome to ${title}! I'm ready to guide your learning and analyze your code.`}
                suggestedPrompts={["Explain Concept", "Show Code Hint", "Check Complexity"]}
                onPromptClick={(p) => {
                  if (p.includes("Explain")) setMentorState("explaining");
                  else if (p.includes("Hint")) setMentorState("thinking");
                  else setMentorState("speaking");
                }}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
