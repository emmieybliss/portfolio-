import type { SkillGroup } from "@/lib/types";

/** Technical skills, grouped by category. No proficiency scores by design. */
export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", description: "Core languages I build with.", items: ["JavaScript", "Python", "PHP"] },
  { title: "Frameworks & Platforms", description: "Server-side and CMS foundations.", items: ["Laravel", "Node.js", "WordPress"] },
  { title: "Data & APIs", description: "Storage, modelling and integration.", items: ["MySQL", "REST APIs"] },
  { title: "Web Technologies", description: "The building blocks of the web.", items: ["HTML5", "CSS3"] },
  { title: "Tools & AI-assisted Development", description: "Workflow, collaboration and AI tooling.", items: ["Git", "GitHub", "VS Code", "Cursor", "Claude Code", "GitHub Copilot"] },
  { title: "Currently Learning", description: "Actively building with and deepening.", items: ["React", "TypeScript"] },
];

export const engineeringCapabilities: string[] = [
  "Backend Development",
  "Web Application Development",
  "REST API Development",
  "Third-Party API Integration",
  "SaaS Development",
  "Database Design",
  "Software Architecture",
  "Payment Gateway Integration",
  "Authentication Systems",
  "Digital Product Engineering",
  "AI-assisted Development",
  "Automation",
];
