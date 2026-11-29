// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { PATTERNS } from './src/lib/patterns.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://leetcode.alecreimel.com',
	integrations: [
		starlight({
			title: 'LeetCode Study Guide',
			description: '50 common interview problems, organized by pattern.',
			components: {
				PageTitle: './src/components/PageTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
			},
			sidebar: [
				{ label: 'Home', link: '/' },
				{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
				...PATTERNS.map(({ slug, label }) => ({
					label,
					collapsed: true,
					items: [{ autogenerate: { directory: `patterns/${slug}` } }],
				})),
			],
		}),
	],
});
