import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Development updates: one Markdown file per entry in src/content/updates/.
 * Only publish what the project documentation records (docs/PROJECT_STATUS.md, docs/DECISIONS.md)
 * or what the team explicitly provides. `lang` keeps the door open for Turkish entries later.
 */
const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    lang: z.enum(['en', 'tr']).default('en'),
    /** Where the facts come from, for the team (not shown on the page). */
    sources: z.array(z.string()).default([]),
  }),
});

export const collections = { updates };
