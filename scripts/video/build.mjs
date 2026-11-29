// `video build <slug>`: copy the kit into the project and generate index.html, chapter cards and captions.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { KIT, fail, loadScript, projectDir, readJson, round } from './lib.mjs';

const OVERLAP = 0.6; // a scene stays up this long under the next scene's sliding screen
const fill = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (_, key) => String(values[key] ?? ''));
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const concat = (dir) => readdirSync(dir).sort().map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');

function host(id, src, start, duration, track, z, kind = 'graphics') {
	return `      <div id="${id}" data-composition-id="${id}" data-composition-src="${src}" data-start="${round(start)}" data-duration="${round(duration)}" data-track-index="${track}" data-track-kind="${kind}" data-width="1080" data-height="1920" style="z-index:${z}"></div>`;
}

function audio(id, src, total, track, extra) {
	return `      <audio id="${id}" class="clip" src="${src}" data-start="0" data-duration="${total}" data-track-index="${track}" ${extra}></audio>`;
}

export function build(slug) {
	const dir = projectDir(slug);
	const script = loadScript(slug);
	const cuesFile = join(dir, 'cues.json');
	if (!existsSync(cuesFile)) fail(`videos/${slug}/cues.json is missing. Run: npm run video -- voice ${slug}`);
	const cues = readJson(cuesFile);

	// 1. The kit: one stylesheet, one script, shared assets. All generated, all gitignored.
	for (const d of ['kit', 'assets/kit', 'compositions/kit']) rmSync(join(dir, d), { recursive: true, force: true });
	mkdirSync(join(dir, 'kit'), { recursive: true });
	mkdirSync(join(dir, 'compositions', 'kit'), { recursive: true });
	writeFileSync(join(dir, 'kit', 'kit.css'), concat(join(KIT, 'css')));
	// A video's own helpers (videos/<slug>/lib.js) load after the kit, so a setup shared by its scenes is written once.
	const own = existsSync(join(dir, 'lib.js')) ? '\n' + readFileSync(join(dir, 'lib.js'), 'utf8') : '';
	writeFileSync(join(dir, 'kit', 'kit.js'), concat(join(KIT, 'js')) + own);
	cpSync(join(KIT, 'assets'), join(dir, 'assets', 'kit'), { recursive: true });

	// 2. Hosts: one per scene, a chapter card for scenes that have one, captions, audio.
	const cardTemplate = readFileSync(join(KIT, 'scenes', 'card.html'), 'utf8');
	const hosts = [];
	script.scenes.forEach((scene, i) => {
		const cue = cues.scenes[scene.id];
		if (!existsSync(join(dir, 'compositions', `${scene.id}.html`))) fail(`videos/${slug}/compositions/${scene.id}.html is missing (scene "${scene.id}" in script.json).`);
		const last = i === script.scenes.length - 1;
		const duration = last ? cues.total - cue.start : cue.duration + OVERLAP;
		hosts.push(host(scene.id, `compositions/${scene.id}.html`, cue.start, duration, 1 + (i % 2), 10 + i));
		if (scene.card) {
			const id = `card-${scene.id}`;
			writeFileSync(join(dir, 'compositions', 'kit', `${id}.html`), fill(cardTemplate, { ...scene.card, id, seal: scene.card.seal || script.seal, duration: round(cue.duration) }));
			hosts.push(host(id, `compositions/kit/${id}.html`, cue.start, cue.duration, 3, 50));
		}
	});
	const groups = cues.lines.map((line, i) => line.caption === false ? '' : `    <div id="cap-${i}" class="lc-cap"><div class="lc-plaque"><span class="lc-seal lc-seal--small">${script.seal}</span><p>${escape(line.text)}</p></div></div>`).filter(Boolean).join('\n');
	writeFileSync(join(dir, 'compositions', 'kit', 'captions.html'), fill(readFileSync(join(KIT, 'scenes', 'captions.html'), 'utf8'), { groups }));
	hosts.push(host('captions', 'compositions/kit/captions.html', 0, cues.total, 4, 60, 'captions'));
	hosts.push(audio('narration', 'assets/narration.mp3', cues.total, 5, 'data-volume="1"'));
	if (existsSync(join(KIT, 'assets', 'music.mp3'))) {
		hosts.push(audio('music', 'assets/kit/music.mp3', cues.total, 6, `data-volume="${script.musicVolume ?? 0.4}" data-fade-in="0.6" data-fade-out="1.2"`));
	}

	const index = fill(readFileSync(join(KIT, 'index.template.html'), 'utf8'), { slug, total: cues.total, cues: JSON.stringify(cues), hosts: hosts.join('\n') });
	writeFileSync(join(dir, 'index.html'), index);
	for (const f of ['hyperframes.json', 'meta.json']) {
		if (!existsSync(join(dir, f))) writeFileSync(join(dir, f), f === 'meta.json' ? JSON.stringify({ id: slug, name: slug }, null, 2) : readFileSync(join(KIT, 'hyperframes.json'), 'utf8'));
	}
	console.log(`build: videos/${slug}/index.html (${cues.total}s, ${script.scenes.length} scenes, ${cues.lines.length} captions)`);
	return cues;
}
