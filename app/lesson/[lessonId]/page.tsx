import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export interface LessonPageProps {
  params: {
    lessonId: string;
  };
}

export default function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = params;

  return (
    <RoutePlaceholder
      routePath={`/lesson/${lessonId}`}
      title={`Interactive Lesson: ${lessonId.replace(/-/g, " ").toUpperCase()}`}
      description="In-depth conceptual lesson with markdown explanations, visual diagrams, code snippets, and live Socratic mentor dialogue."
      assignedTo="Developer 1 (Learning Experience)"
      featuresToBuild={[
        "Split-pane layout with rich markdown lesson on left and interactive quiz/mentor on right",
        "Key takeaways checklist with interactive completion tracking",
        "Kizuna AI Socratic mentor assistant with topic-specific explanations",
        "Previous/Next lesson navigation buttons",
      ]}
      suggestedAction={{
        label: "Jump to Practice Challenge",
        href: "/challenge/two-sum",
      }}
    />
  );
}
