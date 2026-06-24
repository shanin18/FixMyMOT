# FixMyMOT

A UK lead generation platform connecting drivers who've failed their MOT with vetted local garages for free repair quotes. Built with Next.js 15, TypeScript, and Tailwind CSS — deployed on Vercel.

**Live site:** https://fix-my-mot.vercel.app

---

## Features

- **MOT Quote Request Flow** — 2-step form with UK registration plate input, postcode, contact details, and failure reason selector. Client-side validation and confirmation state included.
- **Markdown Content System** — Add a `.md` file to `/content/guides/` and Next.js automatically generates a fully SEO-optimised page. No code changes needed.
- **SEO Pages** — 5 pre-built guides targeting high-intent MOT repair keywords and UK location searches.
- **On-page SEO** — Meta title, description, Open Graph, and keywords on every page via the Next.js Metadata API.
- **Fully Responsive** — Mobile-first layout across all pages.
- **Static Generation** — All pages pre-rendered at build time for fast load speeds.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| gray-matter | Markdown frontmatter parsing |
| remark / remark-html | Markdown to HTML conversion |
| Vercel | Hosting & deployment |

---

## Project Structure

```
├── content/
│   ├── HOW-TO-ADD-CONTENT.md     # Guide for non-developers adding pages
│   └── guides/                   # SEO content pages (Markdown)
│       ├── mot-failure-reasons.md
│       ├── cost-of-mot-repairs.md
│       ├── mot-advisory-items.md
│       ├── mot-after-failure.md
│       └── mot-repairs-manchester.md
│
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── page.tsx              # Homepage
│   │   └── guides/
│   │       ├── page.tsx          # Guides index
│   │       └── [slug]/
│   │           └── page.tsx      # Dynamic guide page
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MotLookupForm.tsx     # MOT quote request form (client component)
│   └── lib/
│       └── content.ts            # Markdown utilities (read, parse, list)
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Adding a New SEO Page

Drop a Markdown file into `content/guides/`:

```markdown
---
title: "MOT Repair Quotes in Birmingham"
description: "Failed your MOT in Birmingham? Get 3 free quotes from vetted local garages."
date: "2024-07-01"
keywords: ["mot repair birmingham", "garage quotes birmingham"]
category: "Location Guide"
---

Your content here...
```

The page goes live at `/guides/mot-repairs-birmingham` automatically on next deploy. See `content/HOW-TO-ADD-CONTENT.md` for the full guide.

---

## Deployment

Push to GitHub and import the repository on [Vercel](https://vercel.com). No extra configuration needed — Vercel auto-detects Next.js and runs the build. A unique preview URL is generated for every push.

```bash
npm run build   # Verify build locally before pushing
```
