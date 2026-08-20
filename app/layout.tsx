import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "CODEMIND AI — AI-Powered Software Engineering Learning Platform",
  description:
    "Master programming, DSA, OOP, DBMS, OS, Computer Networks, Git, and interview prep with Kizuna, your personal anime-inspired AI educational mentor.",
  keywords: [
    "Software Engineering",
    "DSA",
    "Data Structures",
    "Algorithms",
    "AI Tutor",
    "Coding Interview Prep",
    "Computer Science",
  ],
  authors: [{ name: "CODEMIND AI Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-background text-foreground selection:bg-brand-violet selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
