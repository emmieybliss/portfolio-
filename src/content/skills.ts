import type { SkillGroup } from "@/lib/types";

/** Technical skills, grouped by category. No proficiency scores by design. */
export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", description: "Core languages I build with.", items: ["JavaScript", "PHP", "Python", "SQL"] },
  { title: "Frameworks & Platforms", description: "Server-side and content foundations.", items: ["Laravel", "Node.js", "WordPress"] },
  { title: "Currently Learning", description: "Skills I'm actively deepening.", items: ["React", "TypeScript"] },
  { title: "Web & Data", description: "The building blocks of the web.", items: ["HTML5", "CSS3", "REST APIs", "MySQL"] },
  { title: "Development Tools", description: "Workflow and collaboration.", items: ["Git", "GitHub", "VS Code"] },
  { title: "AI-Assisted Development", description: "Tools I use to build faster.", items: ["Claude Code", "Cursor", "GitHub Copilot"] },
];

export const engineeringCapabilities: string[] = [
  "Backend Development",
  "Web Application Development",
  "REST API Development",
  "Third-Party API Integration",
  "SaaS Development",
  "Authentication Systems",
  "Database Design",
  "Software Architecture",
  "Digital Product Engineering",
  "Payment Gateway Integration",
  "WordPress Development",
  "AI-assisted Development",
  "Automation",
];
