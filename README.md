# Emmanuel Boluwatife Oyeleye — Portfolio

Personal portfolio and brand website for **Emmanuel Boluwatife Oyeleye**, Software Engineer, Technology Entrepreneur and Founder of Optimistsky Technologies Limited (RC 10027103).

## Tech stack

- **Next.js 16** (App Router, TypeScript, static generation)
- **Tailwind CSS 4** with a token-based design system (`src/app/globals.css`)
- **next/font** (Inter + Instrument Serif), **next/og** for social images
- **marked** for Markdown articles
- No UI or animation libraries: animations are CSS plus one small IntersectionObserver
- Contact form email via **Resend** REST API (no SDK), credentials from environment variables

## Features

- Pages: Home, About, Projects, project case studies (`/projects/allbiohub`, `/projects/blisslyng`, `/projects/simvaya`, `/projects/atlasnigeria`), Experience, Skills, Writing (+ article pages), Contact, CV, 404
- "Currently Building" section that keeps AtlasNigeria clearly separate from launched products
- Dark/light theme (dark by default), remembered across visits, no flash on load
- Responsive navigation with accessible mobile menu, skip link, focus styles, reduced-motion support
- Portrait, project screenshots and CV all have clean placeholders that switch to real files via config
- Working contact form with validation, honeypot spam trap, rate limiting, and honest success/error states (it says so if email delivery isn't configured)
- SEO: per-page titles and descriptions, canonical URLs, Open Graph + Twitter cards, generated OG image, `sitemap.xml`, `robots.txt`, JSON-LD for Person, projects and articles

## Project structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Home
    about/ projects/ projects/[slug]/ experience/ skills/
    writing/ writing/[slug]/ contact/ cv/
    layout.tsx              Shell, fonts, theme script, Person JSON-LD
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
    globals.css             Design tokens and base styles
  components/               Reusable UI (header, footer, cards, timeline, form…)
  content/                  ← EDIT THESE to update the site
    profile.ts              Name, headline, bio, contacts, portrait, CV, availability
    projects.ts             Projects and case studies
    skills.ts               Skill groups and capabilities
    experience.ts           Experience and education
    articles/*.md           Articles (Markdown)
  lib/                      Types, site config, article loader
public/
  images/profile/           Your portrait
  images/projects/          Project screenshots
  cv/                       Your CV PDF
```

## Environment variables

Copy `.env.example` to `.env.local` for local development, and set the same values in Netlify → Site configuration → Environment variables.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your final public URL (for canonical links and sitemap). On Netlify the site URL is used automatically if unset. |

## Contact form

The form uses Netlify Forms, so it needs no API keys. `public/__forms.html` registers a form named `contact` at deploy time, and the form in `src/components/ContactForm.tsx` posts to it. If you rename or add fields, change both files.

To get each message by email: Netlify → your project → Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification, form `contact`, your address. Submissions are also listed under Forms in the Netlify dashboard. Form detection must be enabled (Forms → Enable form detection).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

Requires Node.js 20.9+ (22 recommended).

## Deploy

**Netlify (configured):** `netlify.toml` is included. Connect the GitHub repo in Netlify (Add new site → Import from Git), keep the defaults, add the environment variables above, and deploy. Netlify's Next.js runtime handles the API route automatically.

**Vercel:** import the repo, add the environment variables, deploy. No config needed.

## Updating content

All content lives in `src/content/`. Edit, commit and push; the site rebuilds automatically.

- **Bio, headline, contact details, social links:** `src/content/profile.ts`
- **Portrait:** put your photo at `public/images/profile/portrait.jpg` (portrait orientation, ~1200×1500), then set `portrait: "/images/profile/portrait.jpg"` in `profile.ts`.
- **Availability badge:** change `availability.label`, or set `availability.show: false` to hide it.
- **CV:** put your PDF at `public/cv/emmanuel-oyeleye-cv.pdf`, then set `cv.available: true` in `profile.ts`. The Download CV button then downloads the file directly. To replace it later, just overwrite the PDF.
- **Projects:** edit `src/content/projects.ts`. Add a project by adding an object (its `slug` becomes the URL). Change `status` between `"live"` and `"in-development"`. In-development projects with `featured: true` get the large "Currently Building" card; the rest appear under "Also in progress".
- **Project screenshots:** add real screenshots to `public/images/projects/` (16:10, e.g. 1600×1000) and set `screenshot: "/images/projects/simvaya.png"`.
- **Technologies per project:** only fill `technologies` with what you want publicly confirmed. Empty lists are hidden.
- **Skills:** `src/content/skills.ts`
- **Experience & education:** `src/content/experience.ts` (add a `period` if you want dates shown).
- **Articles:** copy `src/content/articles/_template.md` to a new file (e.g. `building-saas-in-africa.md`), fill in the frontmatter, set `draft: false`. Files starting with `_` are never published. The Writing page shows a "coming soon" state until the first article exists.

## Content management roadmap

The site is intentionally file-based for now: content is typed, versioned in Git, and needs no database or admin passwords to secure. Editing works from GitHub's web editor on any device.

To move to a dashboard later without touching the UI:

1. **Git-based CMS (lowest effort):** add Decap CMS or TinaCMS pointed at `src/content/`; you get an admin UI at `/admin` with GitHub login, and content stays in the repo.
2. **Headless CMS:** move the data in `src/content/*.ts` into Sanity, Contentful or Strapi using the same shapes as `src/lib/types.ts`, and swap the imports for fetch functions. Components don't change because they only consume these types.

## Content rules

No invented employers, dates, metrics, testimonials, certifications or screenshots. Placeholders are clearly abstract and are replaced via config, not by redesigning pages.
