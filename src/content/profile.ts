import type { Profile } from "@/lib/types";

/**
 * Personal and profile information.
 * Edit this file to update your bio, headline, contact details, portrait, CV and availability.
 */
export const profile: Profile = {
  name: "Emmanuel Boluwatife Oyeleye",
  shortName: "Emmanuel Oyeleye",
  initials: "EO",
  title: "Software Engineer | Technology Entrepreneur | Product Builder",
  identifier: "Software Engineer · Technology Entrepreneur · Founder, Optimistsky Technologies Limited",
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
  // Add your photo to /public/images/profile/ and set e.g. "/images/profile/portrait.jpg"
  portrait: "/images/profile/portrait.jpg",
  availability: {
    show: true,
    label: "Open to opportunities · Available to relocate",
  },
  cv: {
    // Replace /public/cv/emmanuel-oyeleye-cv.pdf to update the CV. Set available: false to hide the download.
    available: true,
    file: "/cv/emmanuel-oyeleye-cv.pdf",
    downloadName: "Emmanuel-Oyeleye-CV.pdf",
  },
  hero: {
    heading: ["Building Technology.", "Creating Products.", "Solving Problems."],
    description:
      "I'm Emmanuel Boluwatife Oyeleye, a software engineer and technology entrepreneur passionate about building digital products, engineering scalable solutions, and turning innovative ideas into reality.",
  },
  bio: {
    intro:
      "Emmanuel Boluwatife Oyeleye is a Nigerian software engineer and technology entrepreneur with 3–5 years of experience in independent software engineering and founder-led digital product development.",
    paragraphs: [
      "He specialises in building web applications, backend systems, SaaS platforms and digital products using JavaScript, Python, PHP (Laravel), Node.js, MySQL, REST APIs and WordPress, and leads development end to end, from idea to production.",
      "Beyond software engineering, he is passionate about identifying real-world problems, developing practical technology solutions and transforming innovative ideas into functional digital products.",
      "He is the founder of Optimistsky Technologies Limited, a Nigerian technology company focused on building and growing digital products and technology-driven ventures. Through this entrepreneurial journey he has built and launched AllBioHub Media, BlissLyng and Simvaya.",
    ],
    interests: [
      "Software engineering",
      "SaaS development",
      "API integrations",
      "Digital infrastructure",
      "Product innovation",
      "AI-assisted software development",
      "Automation",
      "Scalable solutions for African and international markets",
    ],
    philosophy: ["Continuous learning", "Practical innovation", "Ownership", "Building products that create meaningful value"],
    quote: "Great ideas deserve to become real products.",
  },
  experienceYears: "3–5 years",
};
