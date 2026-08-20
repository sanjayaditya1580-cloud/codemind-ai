import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export interface CourseDetailPageProps {
  params: {
    courseId: string;
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { courseId } = params;

  return (
    <RoutePlaceholder
      routePath={`/learn/${courseId}`}
      title={`Course Syllabus: ${courseId.replace(/-/g, " ").toUpperCase()}`}
      description="Detailed module breakdown, estimated lesson durations, prerequisite checks, and direct launch into interactive coding workspaces."
      assignedTo="Developer 1 (Learning Experience)"
      featuresToBuild={[
        "Module accordion layout with lesson completion indicators and locked/unlocked states",
        "Course metadata overview: difficulty level, total lessons, prerequisites, and learning outcomes",
        "Kizuna AI Mentor study tips and concept introduction",
        "Quick start button to resume the latest incomplete lesson",
      ]}
      suggestedAction={{
        label: "Launch First Lesson",
        href: "/lesson/lesson-arrays-intro",
      }}
    />
  );
}
