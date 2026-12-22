import { defineCollection, z } from 'astro:content';

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    clientUrl: z.string().url().optional(),
    business: z.string().optional(),
    role: z.string(),
    problem: z.string(),
    problemImage: z.object({ src: z.string(), alt: z.string() }).optional(),
    approach: z.string().optional(),
    testimonial: z.object({ quote: z.string(), attribution: z.string(), source: z.string().url() }).optional(),
    googleStartupAccelerator: z.boolean().optional(),
    outcome: z.string(),
    closer: z.string().optional(),
    techStack: z.array(z.string()),
    category: z.enum(['consulting', 'foundry', 'founder', 'soundhound']),
    platform: z.string().optional(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { caseStudies, blog };
