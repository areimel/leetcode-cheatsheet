// `video voice <slug>`: narrate script.json with the local Kokoro voice and write the timing cues.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fail, ff, hf, loadScript, projectDir, round, seconds } from './lib.mjs';

const DEFAULTS = { voice: 'bm_george', speed: 1, lead: 0.9, gap: 0.35, tail: 0.7, outro: 1.6 };
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';

/** Speak one line (cached by voice + speed + text) and return { file, duration } of the trimmed take. */
function speak(slug, text, voice, speed) {
	const dir = join(projectDir(slug), '.voice');
	mkdirSync(dir, { recursive: true });
	const key = createHash('sha1').update(`${voice}|${speed}|${text}`).digest('hex').slice(0, 12);
	const raw = join(dir, `${key}.raw.wav`);
	const file = join(dir, `${key}.wav`);
	if (!existsSync(file)) {
		const r = hf(slug, ['tts', text, '-v', voice, '-s', String(speed), '-o', raw, '--json'], { capture: true });
		if (r.status !== 0 || !existsSync(raw)) fail(`tts failed for "${text}": ${r.stdout || r.stderr}`);
		ff(['-i', raw, '-af', TRIM, file]);
	}
	return { file, duration: seconds(file) };
}

/**
 * Lay the lines out in time. Each scene: lead, then its lines separated by `gap`
 * (a line's own `after` adds silence for picture-only action), then tail.
 */
export function voice(slug) {
	const script = loadScript(slug);
	const cfg = { ...DEFAULTS, ...script };
	const cues = { total: 0, scenes: {}, lines: [] };
	const takes = [];
	let clock = 0;
	for (const scene of script.scenes) {
		const start = clock;
		let t = start + (scene.lead ?? cfg.lead);
		const local = [];
		for (const line of scene.lines) {
			const take = speak(slug, line.say || line.text, cfg.voice, cfg.speed);
			takes.push({ file: take.file, at: t });
			const cue = { text: line.text, start: round(t), end: round(t + take.duration) };
			cues.lines.push({ ...cue, scene: scene.id, ...(line.caption === false ? { caption: false } : {}) });
			local.push({ text: line.text, start: round(t - start), end: round(t - start + take.duration) });
			t += take.duration + (line.after ?? 0) + cfg.gap;
		}
		clock = t - cfg.gap + (scene.tail ?? cfg.tail);
		cues.scenes[scene.id] = { start: round(start), duration: round(clock - start), lines: local };
	}
	cues.total = round(clock + cfg.outro);

	const assets = join(projectDir(slug), 'assets');
	mkdirSync(assets, { recursive: true });
	const inputs = takes.flatMap((k) => ['-i', k.file]);
	const delays = takes.map((k, i) => `[${i}:a]adelay=${Math.round(k.at * 1000)}:all=1[a${i}]`).join(';');
	const mix = `${takes.map((_, i) => `[a${i}]`).join('')}amix=inputs=${takes.length}:normalize=0,apad=whole_dur=${cues.total},loudnorm=I=-18:TP=-1.5:LRA=11[out]`;
	ff([...inputs, '-filter_complex', `${delays};${mix}`, '-map', '[out]', '-ar', '48000', '-c:a', 'libmp3lame', '-q:a', '2', join(assets, 'narration.mp3')]);
	writeFileSync(join(projectDir(slug), 'cues.json'), JSON.stringify(cues, null, '\t') + '\n');

	const words = cues.lines.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
	console.log(`voice: ${cues.lines.length} lines, ${words} words, ${cues.total}s → videos/${slug}/assets/narration.mp3, cues.json`);
	return cues;
}
