// `video check|snap|render <slug>`: gate, look, and deliver a video.
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { OUT, fail, ff, hf, loadScript, projectDir, readJson, seconds } from './lib.mjs';
import { build } from './build.mjs';

/** Run `hyperframes check` and print only the findings. Returns true when there are no errors. */
export function check(slug) {
	build(slug);
	const r = hf(slug, ['check', '--json'], { capture: true });
	const dir = join(projectDir(slug), '.hyperframes', 'artifacts', 'checks');
	const latest = existsSync(dir) && readdirSync(dir).map((f) => join(dir, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
	if (!latest) fail(`check produced no report:\n${r.stdout.slice(-2000)}${r.stderr.slice(-2000)}`);
	const report = readJson(latest);
	let errors = 0, warnings = 0;
	for (const [section, body] of Object.entries(report)) {
		for (const f of body?.findings || []) {
			if (f.severity === 'info') continue;
			f.severity === 'error' ? errors++ : warnings++;
			const where = [f.sourceFile, f.selector, f.time != null ? `t=${f.time}s` : ''].filter(Boolean).join(' ');
			console.log(`${f.severity === 'error' ? '✗' : '!'} [${section}/${f.code}] ${where}\n    ${f.message}`);
		}
	}
	console.log(`check: ${errors} errors, ${warnings} warnings (${report.ok ? 'ok' : 'NOT ok'})`);
	return errors === 0 && report.ok;
}

/** Pass-through to `hyperframes snapshot` after a fresh build. e.g. video snap linked-list --review */
export function snap(slug, args) {
	build(slug);
	return hf(slug, ['snapshot', ...args]).status;
}

/** Render, compress for the web, write the poster. Output: public/videos/<slug>.mp4 and .jpg */
export function render(slug) {
	if (!check(slug)) fail('Fix the check errors above before rendering.');
	const script = loadScript(slug);
	const scratch = join(projectDir(slug), '.render');
	mkdirSync(scratch, { recursive: true });
	mkdirSync(OUT, { recursive: true });
	const master = join(scratch, 'master.mp4');
	if (hf(slug, ['render', '--quality', 'delivery', '-o', master]).status !== 0 || !existsSync(master)) fail('render failed');
	const mp4 = join(OUT, `${slug}.mp4`);
	mkdirSync(dirname(mp4), { recursive: true });
	ff(['-i', master, '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', mp4]);
	ff(['-ss', String(script.poster ?? 2), '-i', master, '-frames:v', '1', '-vf', 'scale=540:-2', '-q:v', '4', join(OUT, `${slug}.jpg`)]);
	const mb = (statSync(mp4).size / 1e6).toFixed(1);
	console.log(`render: public/videos/${slug}.mp4 (${seconds(mp4).toFixed(1)}s, ${mb} MB) + public/videos/${slug}.jpg`);
}
