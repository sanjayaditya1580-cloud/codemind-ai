import { RoutePlaceholder } from "@/components/layout/RoutePlaceholder";

export default function LearnPage() {
  return (
    <RoutePlaceholder
      routePath="/learn"
      title="Engineering Curriculum & Course Catalog"
      description="Explore all 10 core computer science and software engineering courses: Programming Fundamentals, OOP, Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Git/GitHub, Software Engineering, and Interview Prep."
      assignedTo="Developer 1 (Learning Experience)"
      featuresToBuild={[
        "Filterable course grid categorized by Fundamentals, Core CS, DSA, Systems, and Career",
        "Interactive course cards with syllabus preview, estimated hours, and difficulty badges",
        "Learning path progression map with prerequisite visualization",
        "Search bar for querying specific computer science topics and technologies",
      ]}
      suggestedAction={{
        label: "View Data Structures Syllabus",
        href: "/learn/data-structures",
      }}
    />
  );
}
