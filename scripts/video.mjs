#!/usr/bin/env node
// Video pipeline for the explainer videos in videos/. See videos/_kit/KIT.md.
// <slug> is a video id: a pattern slug (linked-list) or problems/<problem slug> (problems/two-sum).
//   npm run video -- new <slug>            scaffold videos/<slug>/ from videos/_template
//   npm run video -- voice <slug>          narrate script.json → assets/narration.mp3 + cues.json
//   npm run video -- build <slug>          sync the kit, generate index.html, cards and captions
//   npm run video -- check <slug>          build + hyperframes check (findings only)
//   npm run video -- snap <slug> [args]    build + hyperframes snapshot (e.g. --review, --at 3,9)
//   npm run video -- preview <slug>        build + open the Studio preview
//   npm run video -- render <slug>         check + render → public/videos/<slug>.mp4 and .jpg
import { cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { VIDEOS, fail, hf, projectDir } from './video/lib.mjs';
import { voice } from './video/voice.mjs';
import { build } from './video/build.mjs';
import { check, render, snap } from './video/render.mjs';

const [command, slug, ...rest] = process.argv.slice(2);
if (!command || !slug) fail('Usage: npm run video -- <new|voice|build|check|snap|preview|render> <slug> [args]');
if (!/^(problems\/)?[a-z0-9-]+$/.test(slug)) fail(`Bad video id "${slug}": use a pattern slug (linked-list) or problems/<problem slug> (problems/two-sum).`);

const commands = {
	new() {
		if (existsSync(projectDir(slug))) fail(`videos/${slug} already exists.`);
		cpSync(join(VIDEOS, '_template'), projectDir(slug), { recursive: true });
		console.log(`new: videos/${slug}/ — edit script.json and compositions/, then: npm run video -- voice ${slug}`);
	},
	voice: () => { voice(slug); build(slug); },
	build: () => build(slug),
	check: () => process.exit(check(slug) ? 0 : 1),
	snap: () => process.exit(snap(slug, rest)),
	preview: () => { build(slug); process.exit(hf(slug, ['preview', ...rest]).status); },
	render: () => render(slug),
};
if (!commands[command]) fail(`Unknown command "${command}".`);
commands[command]();
