import type { Profile } from "@/lib/types";

/**
 * Personal and profile information.
 * Edit this file to update your bio, headline, contact details, portrait, CV and availability.
 */
export const profile: Profile = {
  name: "Emmanuel Boluwatife Oyeleye",
  shortName: "Emmanuel Oyeleye",
  initials: "EO",
  title: "Software Engineer & Founder",
  identifier: "Software Engineer & Founder · Founder & CTO, BlissLyng and BlissNova Technologies",
  email: "emmiebliss05@gmail.com",
  location: {
    city: "Ibadan",
    region: "Oyo State",
    country: "Nigeria",
    short: "Ibadan, Nigeria",
  },
  company: {
    name: "Optimistsky Technologies Limited",
    registration: "RC 10027103",
  },
  socials: {
    github: { label: "GitHub", href: "https://github.com/emmieybliss", handle: "emmieybliss" },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/emmieybliss", handle: "emmieybliss" },
  },
  portrait: "/images/profile/portrait.jpg",
  availability: {
    show: true,
    label: "Available now · open to international relocation",
  },
  cv: {
    // Source: cv/cv.html. Re-export it to this PDF after editing.
    available: true,
    file: "/cv/emmanuel-oyeleye-cv.pdf",
    downloadName: "Emmanuel-Oyeleye-CV.pdf",
  },
  hero: {
    heading: ["Building Technology.", "Creating Products.", "Solving Problems."],
    description:
      "I'm Emmanuel Boluwatife Oyeleye, a software engineer and founder who designs, builds and launches SaaS platforms, web applications and digital products, from idea to production.",
  },
  bio: {
    intro:
      "Emmanuel Boluwatife Oyeleye is a Nigerian software engineer and founder who designs, builds and launches scalable SaaS platforms, web applications and developer tools.",
    paragraphs: [
      "He works mainly in JavaScript, Python, PHP (Laravel), MySQL, REST APIs and WordPress, is currently deepening his React and TypeScript, and builds with AI-assisted tools such as Claude Code, Cursor and GitHub Copilot. He is most at home in backend engineering: APIs, authentication, payment integrations and database design.",
      "In 2020 he founded BlissNova Technologies, a software company in Ibadan focused on SaaS platforms, marketplaces and business automation tools, and he is Founder & CTO of BlissLyng, an Africa-focused creator-commerce platform. He is also the founder of Optimistsky Technologies Limited, and has built and launched AllBioHub Media, BlissLyng and Simvaya.",
      "Since 2018 he has also served as an ICT Officer with the Nigeria Police Force, providing technical support, maintaining systems and networks and training staff across departments.",
      "He holds a B.Sc. in Computer Science from the University of Abuja (Second Class Upper, CGPA 3.70/5.00), is available immediately and is open to international relocation and visa sponsorship opportunities.",
    ],
    interests: [
      "Backend engineering",
      "SaaS development",
      "AI-assisted software development",
      "API integrations",
      "Automation",
      "Modern product architecture",
      "Scalable solutions for African and international markets",
    ],
    philosophy: ["Continuous learning", "Practical innovation", "Ownership", "Building products that create meaningful value"],
    quote: "Great ideas deserve to become real products.",
  },
  experienceYears: "6+ years",
};
