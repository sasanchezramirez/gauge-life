import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const gaugeEnum = z.enum(['implications', 'expressions', 'fundamentals']);

const writings = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writings' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      format: z.enum(['poem', 'essay']),
      gauges: z.array(gaugeEnum).min(1),
      area: z.string(),
      summary: z.string(),
      epigraph: z
        .object({
          lines: z.array(z.string()).min(1),
          source: z.string(),
        })
        .optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      projectSlug: z.string().optional(),
      related: z.array(z.string()).optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*/index.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      year: z.string(),
      status: z.string(),
      area: z.string(),
      gauges: z.array(gaugeEnum).min(1).default(['implications']),
      stack: z.array(z.string()).min(1),
      summary: z.string(),
      repos: z
        .array(
          z.object({
            label: z.string(),
            url: z.string().url(),
          })
        )
        .default([]),
      liveUrl: z.string().url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      relatedWritings: z.array(z.string()).default([]),
      hasInteractiveDemo: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const projectDocs = defineCollection({
  loader: glob({
    pattern: ['*/*.{md,mdx}', '!*/index.{md,mdx}'],
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string(),
    order: z.number().int().min(1),
    summary: z.string().optional(),
  }),
});

export const collections = { writings, projects, projectDocs };
