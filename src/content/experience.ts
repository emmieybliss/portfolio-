import type { EducationItem, ExperienceItem } from "@/lib/types";

export const experience: ExperienceItem[] = [
  {
    organisation: "Optimistsky Technologies Limited",
    position: "Founder & Chief Technology Officer",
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
  {
    organisation: "BlissLyng",
    position: "Founder & CTO",
    location: "Nigeria",
    type: "Founder-led SaaS product",
    period: "May 2026 — Present",
    description:
      "Built an Africa-focused SaaS platform offering URL shortening, bio pages, creator storefronts, analytics and digital business tools.",
    responsibilities: [
      "Backend development in PHP Laravel",
      "Scalable platform architecture",
      "Product strategy and UI/UX planning",
      "Feature implementation and deployment",
      "Performance, security and UX improvements",
    ],
  },
  {
    organisation: "Nigeria Police Force",
    position: "Information & Communication Technology Officer",
    location: "Nigeria",
    type: "Employment",
    period: "Jan 2018 — Present",
    description:
      "Provide enterprise-level technical support across multiple departments and keep ICT infrastructure running reliably.",
    responsibilities: [
      "Enterprise technical support",
      "Installing and maintaining systems and networks",
      "Diagnosing software and hardware issues",
      "Training staff on technology use",
      "Reliable ICT infrastructure operation",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "University of Abuja, Nigeria",
    degree: "Bachelor of Science (B.Sc.)",
    discipline: "Computer Science",
    classification: "Second Class Upper Division",
    cgpa: "3.70 / 5.00",
    period: "2017 — 2021",
    summary:
      "Foundation in software engineering, algorithms, data structures, database systems, computer networks, operating systems, web development and programming.",
  },
];
