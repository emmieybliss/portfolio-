import { profile } from "@/content/profile";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  // Netlify provides URL (primary site URL) at build time.
  if (process.env.URL) return process.env.URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | Software Engineer & Founder`,
  description:
    "Discover the work, projects and professional journey of Emmanuel Boluwatife Oyeleye, a Nigerian software engineer and founder of BlissNova Technologies and BlissLyng, open to international relocation.",
  keywords: [
    "Emmanuel Boluwatife Oyeleye",
    "Emmanuel Oyeleye",
    "Software Engineer Nigeria",
    "Software Engineer & Founder",
    "BlissNova Technologies",
    "Optimistsky Technologies Limited",
    "AllBioHub",
    "BlissLyng",
    "Simvaya",
    "AtlasNigeria",
    "Ibadan",
  ],
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/contact" },
] as const;

export const cvHref = profile.cv.available ? profile.cv.file : "/cv";

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path === "/" ? "" : path}`;
}
