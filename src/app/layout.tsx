import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import { siteConfig, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.title, template: `%s | ${profile.shortName}` },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: profile.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint: applies the saved theme (default: dark) and enables reveal animations.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;d.classList.add('js');if(t!=='light'){d.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Software Engineer & Technology Entrepreneur",
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location.city,
    addressRegion: profile.location.region,
    addressCountry: "NG",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Abuja" },
  worksFor: { "@type": "Organization", name: profile.company.name },
  knowsAbout: ["Software Engineering", "SaaS Development", "API Integration", "Web Applications", "Backend Development", "JavaScript", "Python", "PHP", "Node.js", "Laravel"],
  sameAs: [profile.socials.github.href, profile.socials.linkedin.href],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={personJsonLd} />
      </head>
      <body className="min-h-dvh font-sans">
        <SiteHeader />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
