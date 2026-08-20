import Link from "next/link";
import { ArrowRight, BookOpen, Terminal, Sparkles, Bot } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AvatarMentor } from "@/components/avatar/AvatarMentor";

export default function HomePage() {
  return (
    <div className="space-y-12 max-w-5xl mx-auto py-6">
      {/* Hero Foundation Section */}
      <div className="text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violetLight text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
          <span>Hackathon Foundation &bull; Two-Developer Architecture</span>
        </div>

        <h1 className="heading-display text-white max-w-4xl mx-auto">
          Master Software Engineering with an{" "}
          <span className="gradient-text-violet">AI Educational Mentor</span>
        </h1>

        <p className="text-body text-muted max-w-2xl mx-auto text-base sm:text-lg">
          Personalized curriculum covering Programming Fundamentals, DSA, OOP, Systems,
          and Interview Prep with an intelligent anime-inspired educational guide.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/dashboard">
            <Button size="lg" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Open Student Dashboard
            </Button>
          </Link>
          <Link href="/learn">
            <Button size="lg" variant="secondary" leftIcon={<BookOpen className="h-4 w-4" />}>
              Explore 10 Core Courses
            </Button>
          </Link>
          <Link href="/practice">
            <Button size="lg" variant="outline" leftIcon={<Terminal className="h-4 w-4" />}>
              DSA Practice Hub
            </Button>
          </Link>
        </div>
      </div>

      {/* Interactive AI Mentor Showcase Card */}
      <Card variant="gradient" className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <AvatarMentor state="idle" size="md" />
          <div className="space-y-2">
            <Badge variant="cyan" size="sm">
              <Bot className="h-3 w-3" />
              <span>Meet Kizuna — AI Mentor</span>
            </Badge>
            <h3 className="text-xl font-bold text-white">Your Socratic Computer Science Companion</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Kizuna observes your code in real-time, identifies complexity bottlenecks, adapts explanations to your skill level, and celebrates your breakthroughs.
            </p>
          </div>
        </div>
      </Card>

      {/* Quick Route Directory for Reviewers & Developers */}
      <div className="space-y-4">
        <h2 className="heading-section text-white text-center">Architecture Routes & Endpoints</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { href: "/dashboard", title: "Dashboard", desc: "Student overview, active streak, next lessons", tag: "Overview" },
            { href: "/learn", title: "Learn (/learn)", desc: "10 Core CS courses catalog & roadmap", tag: "Dev 1" },
            { href: "/learn/data-structures", title: "Course Details", desc: "Syllabus, modules, and lessons breakdown", tag: "Dev 1" },
            { href: "/lesson/lesson-arrays-intro", title: "Lesson Workspace", desc: "Interactive concept viewer with AI mentor", tag: "Dev 1" },
            { href: "/practice", title: "Practice Hub", desc: "DSA topics (Arrays, Trees, Graphs, DP)", tag: "Dev 2" },
            { href: "/challenge/two-sum", title: "Challenge Sandbox", desc: "Coding editor, test runner & feedback", tag: "Dev 2" },
            { href: "/performance", title: "Performance", desc: "Skill radar, accuracy & learning metrics", tag: "Dev 1/2" },
            { href: "/achievements", title: "Achievements", desc: "Badges, trophies, level progression & XP", tag: "Dev 2" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group">
              <Card variant="interactive" className="h-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm text-white group-hover:text-brand-violetLight transition-colors">
                    {item.title}
                  </span>
                  <Badge variant="secondary" size="sm">{item.tag}</Badge>
                </div>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
