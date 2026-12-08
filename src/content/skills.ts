import type { SkillGroup } from "@/lib/types";

/** Technical skills, grouped by category. No proficiency scores by design. */
export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", description: "Core languages I build with.", items: ["JavaScript", "Python", "PHP"] },
  { title: "Frameworks & Runtime", description: "Server-side foundations.", items: ["Node.js", "Laravel"] },
  { title: "Database", description: "Data storage and modelling.", items: ["MySQL"] },
  { title: "Web Technologies", description: "The building blocks of the web.", items: ["HTML", "CSS"] },
  { title: "Development Tools", description: "Workflow and collaboration.", items: ["Git"] },
];

export const engineeringCapabilities: string[] = [
  "Backend Development",
  "Web Application Development",
  "REST API Development",
  "Third-Party API Integration",
  "SaaS Development",
  "Database Design",
  "Software Architecture",
  "Digital Product Engineering",
  "Payment Gateway Integration",
];
