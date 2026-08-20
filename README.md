# CODEMIND AI

> **AI-Powered Personalized Software Engineering Learning Platform**  
> Hackathon Architectural Foundation & Scalable Two-Developer Frontend System.

---

## 🌟 Overview

**CODEMIND AI** is a state-of-the-art educational platform designed to teach computer science and software engineering from first principles through advanced interview preparation.

The central experience is powered by **Kizuna**, an anime-inspired educational AI mentor that observes student code in real-time, explains algorithmic trade-offs, detects complexity bottlenecks, provides Socratic hints, and guides learners through interactive coding challenges.

### Core Curriculum Domains Covered:
- **Programming Fundamentals** (Memory models, pointers, scope, control flow)
- **Object-Oriented Programming** (Design patterns, encapsulation, SOLID principles)
- **Data Structures** (Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hash Tables)
- **Algorithms** (Big-O analysis, Divide & Conquer, Greedy, Dynamic Programming)
- **Database Management Systems (DBMS)** (Relational algebra, SQL, B-Trees, ACID, WAL)
- **Operating Systems** (Paging, virtual memory, threads, synchronization, deadlocks)
- **Computer Networks** (OSI model, TCP/IP handshake, HTTP/2 & HTTP/3, TLS/SSL)
- **Git & GitHub** (DAG object store, interactive rebasing, merge workflows)
- **Software Engineering** (System design basics, testing, clean architecture)
- **Interview Preparation** (Top FAANG algorithmic patterns, behavioral STAR method)

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode enabled)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom dark mode palette, glassmorphism tokens)
- **Motion & Interaction**: [Framer Motion](https://www.framer.com/motion/) (Micro-interactions, state transitions)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utility**: `clsx`, `tailwind-merge`, `class-variance-authority`

---

## 📁 Repository Structure

```
codemind-ai/
├── app/                              # Next.js App Router Pages
│   ├── layout.tsx                    # Root layout with fonts, metadata, AppShell
│   ├── page.tsx                      # Route: / (Platform landing & directory)
│   ├── dashboard/page.tsx            # Route: /dashboard (Student overview)
│   ├── learn/
│   │   ├── page.tsx                  # Route: /learn (10 Core courses catalog)
│   │   └── [courseId]/page.tsx       # Route: /learn/[courseId] (Course syllabus)
│   ├── lesson/[lessonId]/page.tsx    # Route: /lesson/[lessonId] (Interactive lesson)
│   ├── practice/page.tsx             # Route: /practice (DSA problem catalog)
│   ├── challenge/[challengeId]/page.tsx # Route: /challenge/[challengeId] (Code sandbox)
│   ├── performance/page.tsx          # Route: /performance (Skill metrics & radar)
│   └── achievements/page.tsx         # Route: /achievements (Badges & XP progress)
├── components/
│   ├── ui/                           # Reusable UI component primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Progress.tsx
│   │   ├── Avatar.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Tabs.tsx
│   │   ├── Modal.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Dropdown.tsx
│   │   ├── LoadingState.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── SectionHeader.tsx
│   │   └── index.ts
│   ├── layout/                       # Layout & Navigation Shell
│   │   ├── AppShell.tsx
│   │   ├── Navbar.tsx
│   │   ├── MobileNav.tsx
│   │   └── RoutePlaceholder.tsx
│   ├── avatar/                       # Educational Anime AI Mentor
│   │   ├── AvatarMentor.tsx          # Interactive states: idle, thinking, speaking, explaining, success
│   │   └── MentorSpeechBubble.tsx
│   ├── learning/                     # Dev 1 Ownership (Syllabus, Lesson Viewer, Topics)
│   │   └── index.ts
│   ├── coding/                       # Dev 2 Ownership (Editor, Test Runner, Sandbox)
│   │   └── index.ts
│   ├── gamification/                 # Dev 2 Ownership (Streak, Badges, Level Progress)
│   │   └── index.ts
│   └── analytics/                    # Dev 1/2 Ownership (Skill Radar, Heatmap)
│       └── index.ts
├── lib/
│   ├── types.ts                      # Centralized TypeScript interfaces
│   ├── mock-data.ts                  # Comprehensive mock data sets
│   ├── utils.ts                      # Helpers (cn, formatting, XP levels)
│   ├── animations.ts                 # Reusable Framer Motion transitions
│   └── services/                     # Pluggable Service Layer Abstractions
│       ├── ai-tutor.ts               # askAITutor(), getInitialMentorGreeting()
│       ├── code-analysis.ts          # analyzeSubmission()
│       ├── code-execution.ts         # runCode()
│       └── achievements.ts           # getUserAchievements(), calculateStudentLevelData()
├── hooks/
│   ├── use-media-query.ts            # Responsive breakpoint hook
│   └── use-reduced-motion.ts         # Accessibility preference hook
├── public/
│   ├── avatars/                      # Anime mentor assets slot
│   ├── images/
│   └── icons/
├── styles/
│   └── globals.css                   # Design tokens, typography, glassmorphic utilities
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

---

## 👥 Two Developer Workflow

This project architecture is deliberately partitioned so two developers can work simultaneously from different computers without merge conflicts:

### Developer 1: Learning & Curriculum Experience
- **Primary Directories**:
  - `app/learn/` & `app/learn/[courseId]/`
  - `app/lesson/[lessonId]/`
  - `components/learning/`
  - `components/analytics/`
- **Key Responsibilities**:
  - Course catalog grid, category filters, and syllabus accordion
  - Interactive lesson viewer with markdown rendering and conceptual diagrams
  - Socratic AI mentor integration inside reading/concept modules
  - Skill radar matrix and study progress analytics

### Developer 2: Coding Sandbox, Challenges & Gamification
- **Primary Directories**:
  - `app/practice/`
  - `app/challenge/[challengeId]/`
  - `app/achievements/`
  - `components/coding/`
  - `components/gamification/`
- **Key Responsibilities**:
  - Code editor workspace with multi-language tabs (TypeScript, Python, C++, Java)
  - Test runner panel with expected vs actual output and custom inputs
  - Real-time AI code analysis (time/space complexity feedback and optimization hints)
  - Streak tracker, level-up celebration modal, badge showcase, and XP system

---

## 🌿 Git Branch Strategy

Both developers should branch off `main` using feature prefixes:

```bash
# Developer 1 branches:
git checkout -b feature/dev1-course-catalog
git checkout -b feature/dev1-lesson-viewer
git checkout -b feature/dev1-analytics-matrix

# Developer 2 branches:
git checkout -b feature/dev2-code-sandbox
git checkout -b feature/dev2-test-runner
git checkout -b feature/dev2-gamification-badges
```

### Pull Request & Integration Rules:
1. Always run `npm run lint` and `npx tsc --noEmit` before opening a pull request.
2. Only import shared components from `@/components/ui`, shared types from `@/lib/types`, and shared services from `@/lib/services`.
3. Do not modify `lib/types.ts` or `lib/mock-data.ts` without notifying your teammate.

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Node.js 18.18+ or 20+ (Node v20+ recommended)
- npm 9+ or pnpm / yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Copy Environment Template
```bash
cp .env.example .env.local
```

### 4. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Verification & Build Commands

```bash
# Typecheck
npx tsc --noEmit

# Linting
npm run lint

# Production Build
npm run build
```

---

## 🎨 Design System Guidelines

- **Background**: Near-black `#090a0f`
- **Primary Accents**: Electric Violet `#8b5cf6`, Cyan `#06b6d4`, Subtle Pink `#ec4899`
- **Surfaces**: Glassmorphic panels (`backdrop-blur-md`, `border-white/10`)
- **Typography**: Responsive scale (`heading-display`, `heading-page`, `heading-section`, `text-body`, `text-small`, `text-code`)
- **Accessibility**: Semantic HTML, visible focus rings, ARIA roles, and `prefers-reduced-motion` compliance