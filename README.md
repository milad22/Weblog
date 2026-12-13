# Milad Haddadi — weblog

A bilingual (English + Persian) weblog built with [Astro](https://astro.build) and
published on GitHub Pages at **https://milad22.github.io/Weblog/**.

English lives at the root, Persian under `/fa/`. The two sides are independent:
a post can exist in one language only.

## Writing a post

Add a Markdown file to the right folder and push to `main`. The site rebuilds itself
in about a minute (watch the **Actions** tab).

```
src/content/posts/
  en/ideas/      English essays            → /ideas/<file-name>/
  en/books/      English book reviews      → /books/<file-name>/
  en/places/     English hikes and parks   → /places/<file-name>/
  fa/ideas/      Persian essays            → /fa/ideas/<file-name>/
  fa/books/ …    (any section works in either language)
```

The file name becomes the URL, so use lowercase words with dashes:
`the-overview-effect.md`. A post with pictures can be a folder instead:
`en/places/zion/index.md` with the photos beside it.

### An essay

```markdown
---
title: The overview effect
description: One sentence shown under the title and in lists.
date: 2026-12-20
tags: [space, perspective]
---
Write in Markdown. **bold**, *italic*, [a link](https://example.com).

## A heading

> A quote

![What the photo shows](./photo.jpg)
```

Add `draft: true` to keep a post off the live site.

### A book review

```yaml
---
title: Your headline for the review
date: 2026-12-20
tags: [fiction]
book:
  title: Flatland
  author: Edwin A. Abbott
  year: 1884
  rating: 4          # out of 5, halves allowed (3.5)
  read: 2026-11-28   # optional
  verdict: One line that sums it up.
  cover: ./cover.jpg # optional; without it a typographic cover is drawn
  genre: Fiction     # optional
  pages: 96          # optional
---
```

### A place (hike / park)

```yaml
---
title: Your headline
date: 2026-12-20
tags: [hiking]
cover: ./photo.jpg   # optional big photo at the top
coverAlt: Sunrise over the canyon
place:
  name: Angels Landing
  region: Zion National Park, Utah
  country: USA
  kind: Day hike
  lat: 37.2692       # right-click the spot in Google Maps to copy these
  lng: -112.9481
  rating: 4.5
  distance: 8.7 km round trip   # optional, any text
  elevation: 450 m              # optional
  difficulty: Strenuous         # optional
  duration: 4 to 5 hours        # optional
---
```

Every place appears on the map on the Places page.

## Settings

Everything you are likely to change is in **`site.config.mjs`**: name, tagline,
links, comments (Giscus), analytics (GoatCounter), and the address.

The About page text is in `src/content/about/en.md` and `fa.md`; the photo is
`src/assets/portrait.jpg`.

### Moving to miladhaddadi.com

1. In `site.config.mjs` set `url: 'https://miladhaddadi.com'` and `base: '/'`.
2. Create `public/CNAME` containing `miladhaddadi.com`.
3. In the repo: Settings → Pages → Custom domain → `miladhaddadi.com`, and point the
   domain's DNS at GitHub Pages.

### Adding a section later (photos, projects, physics)

Add its name to `SECTIONS` in `src/lib/i18n.ts`, give it a title and intro in both
languages in the same file, and create `src/content/posts/en/<section>/`. MDX
(`.mdx`) posts are supported, so interactive components can go straight into a post.

## Working on it locally

```
npm install
npm run dev      # http://localhost:4321/Weblog/
npm run build
```
