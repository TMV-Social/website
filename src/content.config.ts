import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: reference('library'),
    cover: z.string(),
    excerpt: z.string(),
  }),
});

const faq = defineCollection({
  loader: glob({ base: './src/content/faq', pattern: '**/*.mdx' }),
  schema: z.object({
    question: z.string(),
    category: z.string().default(''),
    order: z.number().default(0),
  }),
});

const library = defineCollection({
  loader: glob({ base: './src/content/library', pattern: '**/*.mdx' }),
  schema: z.looseObject({
    title: z.string(),
    picture: z.string().optional(),
    jobTitle: z.string().optional(),
    twitterUrl: z.string().optional(),
    linkedinUrl: z.string().optional(),
    websiteUrl: z.string().optional(),
  }),
});

const policies = defineCollection({
  loader: glob({ base: './src/content/policies', pattern: '**/*.mdx' }),
  schema: z.object({ title: z.string(), date: z.coerce.date() }),
});

export const collections = { articles, faq, library, policies };
