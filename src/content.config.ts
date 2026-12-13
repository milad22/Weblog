import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Every post is a Markdown (or MDX) file in src/content/posts/<lang>/<section>/.
 *   src/content/posts/en/books/flatland.md        → /books/flatland/
 *   src/content/posts/fa/ideas/chera-weblog.md    → /fa/ideas/chera-weblog/
 * A post with pictures can be a folder instead:  …/books/flatland/index.md
 * with the images next to it.
 */
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '').replace(/\/index$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      // Optional large picture at the top of the post (also used for places).
      cover: image().optional(),
      coverAlt: z.string().optional(),

      // Book reviews
      book: z
        .object({
          title: z.string(),
          author: z.string(),
          year: z.number().optional(),
          rating: z.number().min(0).max(5).optional(),
          read: z.coerce.date().optional(),
          verdict: z.string().optional(),
          cover: image().optional(),
          genre: z.string().optional(),
          pages: z.number().optional(),
        })
        .optional(),

      // Place reviews (hikes, parks)
      place: z
        .object({
          name: z.string(),
          region: z.string().optional(),
          country: z.string().optional(),
          kind: z.string().optional(),
          lat: z.number(),
          lng: z.number(),
          rating: z.number().min(0).max(5).optional(),
          distance: z.string().optional(),
          elevation: z.string().optional(),
          difficulty: z.string().optional(),
          duration: z.string().optional(),
        })
        .optional(),
    }),
});

// The About page text, one file per language: src/content/about/en.md, fa.md
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.object({ title: z.string(), lede: z.string() }),
});

export const collections = { posts, about };
