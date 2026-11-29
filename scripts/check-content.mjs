#!/usr/bin/env node
// Checks that every problem has a complete article, six solution files and 2-3 variations.
// Usage: node scripts/check-content.mjs [--expect 50]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PATTERNS } from '../src/lib/patterns.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const DOCS = join(ROOT, 'src/content/docs/patterns');
const SOLUTIONS = join(ROOT, 'solutions');
const SOLUTION_FILES = ['solution.py', 'solution.ts', 'Solution.java'];
const TEST_FILES = ['test.py', 'test.ts', 'Test.java'];
const SECTIONS = ['## The problem', '## Key insight', '<Solution />', '## Complexity', '## Watch out for', '## Variations'];
const FRONTMATTER = ['title', 'description', 'difficulty', 'leetcode', 'leetcodeSlug', 'time', 'space'];

const problems = [];
const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

function checkArticle(pattern, file) {
	const slug = file.replace(/\.mdx$/, '');
	const where = `${pattern}/${file}`;
	const text = readFileSync(join(DOCS, pattern, file), 'utf8');
	const [, frontmatter = '', body = ''] = text.split(/^---$/m);

	for (const field of FRONTMATTER) {
		if (!new RegExp(`^${field}:`, 'm').test(frontmatter)) fail(where, `frontmatter missing "${field}"`);
	}
	if (!new RegExp(`^leetcodeSlug: ${slug}$`, 'm').test(frontmatter)) fail(where, 'leetcodeSlug must equal the filename');
	if (!body.includes("import Solution from '@components/Solution.astro';")) fail(where, 'missing Solution import');

	let cursor = 0;
	for (const section of SECTIONS) {
		const at = body.indexOf(`\n${section}`, cursor);
		if (at === -1) fail(where, `missing or out-of-order section "${section}"`);
		else cursor = at + 1;
	}
	const variations = (body.split('\n## Variations')[1] ?? '').match(/^### /gm)?.length ?? 0;
	if (variations < 2 || variations > 3) fail(where, `has ${variations} variations, needs 2-3`);

	const dir = join(SOLUTIONS, slug);
	for (const name of [...SOLUTION_FILES, ...TEST_FILES]) {
		if (!existsSync(join(dir, name))) fail(where, `missing solutions/${slug}/${name}`);
	}
	for (const name of SOLUTION_FILES) {
		if (!existsSync(join(dir, name))) continue;
		const source = readFileSync(join(dir, name), 'utf8');
		if (!source.includes('@start') || !source.includes('@end')) fail(where, `${name} missing @start/@end markers`);
	}
	problems.push(slug);
}

for (const { slug: pattern } of PATTERNS) {
	const dir = join(DOCS, pattern);
	if (!existsSync(dir)) {
		fail(pattern, 'pattern folder missing');
		continue;
	}
	const files = readdirSync(dir);
	if (!files.includes('index.md')) fail(pattern, 'missing index.md overview');
	files.filter((f) => f.endsWith('.mdx')).forEach((file) => checkArticle(pattern, file));
}

for (const entry of readdirSync(SOLUTIONS, { withFileTypes: true })) {
	if (entry.isDirectory() && entry.name !== '_lib' && !problems.includes(entry.name)) {
		fail(`solutions/${entry.name}`, 'has no article');
	}
}

const expectAt = process.argv.indexOf('--expect');
if (expectAt !== -1 && problems.length !== Number(process.argv[expectAt + 1])) {
	fail('total', `found ${problems.length} problems, expected ${process.argv[expectAt + 1]}`);
}

// Videos are optional per page, so a missing one is a warning, not a failure.
const noVideo = PATTERNS.filter(({ slug }) => !existsSync(join(ROOT, 'public', 'videos', `${slug}.mp4`)));
noVideo.forEach(({ slug }) => console.log(`WARN patterns/${slug}: no overview video (npm run video -- render ${slug})`));
console.log(`${PATTERNS.length - noVideo.length}/${PATTERNS.length} pattern overview videos present`);
// A problem slug equal to a pattern slug (binary-search) shares that file name, so its page shows
// the overview video; it does not count as a problem video.
const patternSlugs = new Set(PATTERNS.map(({ slug }) => slug));
problems.filter((slug) => patternSlugs.has(slug)).forEach((slug) => console.log(`WARN ${slug}: problem slug equals a pattern slug; its page shows the overview video`));
const withVideo = problems.filter((slug) => !patternSlugs.has(slug) && existsSync(join(ROOT, 'public', 'videos', `${slug}.mp4`)));
console.log(`${withVideo.length}/${problems.length} problem videos present`);

errors.forEach((error) => console.log(`FAIL ${error}`));
console.log(`\n${problems.length} problem(s) checked, ${errors.length} issue(s)`);
process.exit(errors.length ? 1 : 0);
