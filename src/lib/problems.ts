import { getCollection } from 'astro:content';
import { PATTERNS } from './patterns.mjs';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Problem {
	slug: string;
	title: string;
	difficulty: Difficulty;
	leetcode: number;
	pattern: string;
	patternLabel: string;
	href: string;
	time?: string;
	space?: string;
}

/** Every problem article (a docs entry with `difficulty`), in pattern order then sidebar order. */
export async function getProblems(): Promise<Problem[]> {
	const entries = await getCollection('docs', (e) => e.data.difficulty !== undefined);
	const patternIndex = (slug: string) => PATTERNS.findIndex((p) => p.slug === slug);
	return entries
		.map((e) => {
			const [, pattern = '', slug = ''] = e.id.split('/');
			return {
				slug,
				title: e.data.title,
				difficulty: e.data.difficulty as Difficulty,
				leetcode: e.data.leetcode ?? 0,
				pattern,
				patternLabel: PATTERNS[patternIndex(pattern)]?.label ?? pattern,
				href: `/${e.id}/`,
				time: e.data.time,
				space: e.data.space,
				order: e.data.sidebar?.order ?? 99,
			};
		})
		.sort((a, b) => patternIndex(a.pattern) - patternIndex(b.pattern) || a.order - b.order)
		.map(({ order, ...problem }) => problem);
}
