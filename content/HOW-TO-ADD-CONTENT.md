# How to Add New SEO Pages (No Coding Required)

This guide explains how to create a new page on the FixMyMOT website by adding a single Markdown file. No developer needed.

---

## How It Works

Every file you create in the `content/guides/` folder automatically becomes a live page on the website at:

```
https://fix-my-mot.vercel.app/guides/YOUR-FILE-NAME
```

For example, if you create `content/guides/mot-repairs-birmingham.md`, the page will go live at:

```
https://fix-my-mot.vercel.app/guides/mot-repairs-birmingham
```

---

## Step-by-Step: Adding a New Page

### 1. Create a new file in `content/guides/`

File names must:
- Use lowercase letters only
- Use hyphens instead of spaces (e.g. `mot-repair-london.md`)
- End in `.md`

### 2. Add the "frontmatter" at the top of the file

Every file must start with a block between `---` lines. This controls the page's title, URL description, and SEO settings:

```markdown
---
title: "Your Page Title Here"
description: "A one or two sentence summary of the page. This appears in Google search results."
date: "2024-07-01"
keywords: ["keyword one", "keyword two", "keyword three"]
category: "Location Guide"
---
```

**Field reference:**

| Field | Required | What it does |
|-------|----------|--------------|
| `title` | Yes | Page headline and browser tab title |
| `description` | Yes | Shown in Google results (aim for 140–160 characters) |
| `date` | Yes | Publication date (format: YYYY-MM-DD) |
| `keywords` | No | SEO keywords (list format) |
| `category` | No | Label shown on the guides index page |
| `location` | No | City/region name (for location pages) |

### 3. Write your content using Markdown

After the frontmatter block, write your content. Here are the main formatting options:

```markdown
## This is a Heading 2 (main section headings)

### This is a Heading 3 (sub-sections)

Regular paragraph text goes here. Just type normally.

- Bullet point one
- Bullet point two
- Bullet point three

**Bold text** and *italic text* work like this.

> This is a blockquote — useful for callouts or quotes.

[Link text](https://example.co.uk) — how to add a hyperlink.
```

### 4. Save the file

That's it. On next deploy (or immediately in development), the page is live. No code changes needed.

---

## Tips for Good SEO Pages

- **Title**: Include your main keyword naturally (e.g. "MOT Repairs in Birmingham — Compare Local Garages")
- **Description**: Write for humans, not robots. What problem does this page solve?
- **Length**: Aim for 500–1,000 words per page minimum
- **Internal links**: Link to other guides and back to the homepage quote form using `[text](/guides/other-slug)` or `[Get free quotes](/#get-quotes)`
- **Keywords**: Use the main keyword naturally in your first paragraph and in at least one heading
- **Location pages**: Use a consistent structure — intro, common local failures, pricing table, how FixMyMOT helps, CTA

---

## Example: Minimal New Page

Save this as `content/guides/mot-repairs-leeds.md`:

```markdown
---
title: "MOT Repair Quotes in Leeds — Compare Local Garages"
description: "Failed your MOT in Leeds? Get 3 free repair quotes from vetted local garages. No obligation, fast turnaround."
date: "2024-07-10"
keywords: ["mot repair leeds", "garage quotes leeds", "failed mot leeds"]
category: "Location Guide"
location: "Leeds"
---

If your car has failed its MOT in Leeds, FixMyMOT can match you with trusted local mechanics offering competitive fixed-price quotes.

## Common MOT Failures in Leeds

...

## Get Your Free Quotes

Enter your reg plate at the top of this page to receive up to 3 free quotes from vetted garages near Leeds.
```

---

## Need Help?

If anything breaks or a page isn't appearing, contact your developer and share the `.md` file. The issue is almost always a formatting problem in the frontmatter block.
