import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

/** Extra frontmatter for problem articles. A page is a "problem" when `difficulty` is set. */
const problemFields = z.object({
	difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
	leetcode: z.number().int().positive().optional(),
	leetcodeSlug: z.string().optional(),
	time: z.string().optional(),
	space: z.string().optional(),
	premium: z.boolean().optional(),
});

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: problemFields }) }),
};
