import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bilingualText = z.object({
  zh: z.string(),
  en: z.string(),
});

const bilingualList = z.object({
  zh: z.array(z.string()),
  en: z.array(z.string()),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    category: z.enum(['security', 'ai-security', 'engineering', 'competition']),
    badge: bilingualText,
    title: bilingualText,
    subtitle: bilingualText,
    summary: bilingualText,
    status: bilingualText,
    tags: z.array(z.string()),
    repoUrl: z.string().optional(),
    repoLabel: z.string().optional(),
    images: z
      .array(
        z.object({
          src: z.string(),
          captionZh: z.string(),
          captionEn: z.string(),
        })
      )
      .default([]),
    problem: bilingualText,
    motivation: bilingualText,
    myContribution: bilingualList,
    aiCollaboration: bilingualText,
    architecture: bilingualText,
    methodology: bilingualText,
    evaluation: bilingualText,
    evidence: bilingualList,
    limitations: bilingualText,
    lessonsLearned: bilingualText,
  }),
});

export const collections = { projects };
