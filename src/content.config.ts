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

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Idea', 'In progress', 'Writing up', 'Under review', 'Published', 'Done']),
    kind: z.enum(['PhD', 'Side project', 'Hackathon']),
    // Shown in place of the status; the card also spans the full grid width.
    award: z.string().optional(),
    started: z.coerce.date(),
    order: z.number().default(100),
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional().default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects };
