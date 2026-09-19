import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum([
      'Research Notes',
      'Science Explained',
      'PhD Journey',
      'Personal Notes',
    ]),
    readingTime: z.string().default('4 min read'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    references: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { writing };
