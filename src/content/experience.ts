import type { EducationItem, ExperienceItem } from "@/lib/types";

export const experience: ExperienceItem[] = [
  {
    organisation: "Optimistsky Technologies Limited",
    position: "Founder & Technology Entrepreneur",
    registration: "RC 10027103",
    location: "Nigeria",
    type: "Founder-led product development and independent software engineering",
    // Add a period (e.g. "2023 — Present") only if you want dates shown.
    description:
      "Founded Optimistsky Technologies Limited to build and grow technology-driven products, software platforms and digital ventures.",
    responsibilities: [
      "Software product development",
      "Technical planning and architecture",
      "Product conceptualisation",
      "Business strategy",
      "Digital venture management",
      "API integrations",
      "Product launches",
      "Strategic partnerships",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "University of Abuja, Nigeria",
    degree: "Bachelor of Science (B.Sc.)",
    discipline: "Computer Science",
    classification: "Second Class Upper Division",
    cgpa: "3.70",
  },
];
