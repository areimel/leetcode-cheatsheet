// Shared paths and process helpers for the video pipeline.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const VIDEOS = join(ROOT, 'videos');
export const KIT = join(VIDEOS, '_kit');
export const OUT = join(ROOT, 'public', 'videos');
const PY = join(VIDEOS, '.venv', 'bin', 'python');

export const projectDir = (slug) => join(VIDEOS, slug);

export function readJson(file) {
	return JSON.parse(readFileSync(file, 'utf8'));
}

export function loadScript(slug) {
	const file = join(projectDir(slug), 'script.json');
	if (!existsSync(file)) fail(`No video named "${slug}" (missing ${file}). Create it with: npm run video -- new ${slug}`);
	return readJson(file);
}

export function fail(message) {
	console.error(`✗ ${message}`);
	process.exit(1);
}

const env = { ...process.env, NODE_NO_WARNINGS: '1', ...(existsSync(PY) ? { HYPERFRAMES_PYTHON: PY } : {}) };

/** Run the Hyperframes CLI inside a video project. Returns { status, stdout }. */
export function hf(slug, args, { capture = false } = {}) {
	const r = spawnSync('npx', ['--no-install', 'hyperframes', ...args], {
		cwd: projectDir(slug), env, encoding: 'utf8', stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit', maxBuffer: 64 * 1024 * 1024,
	});
	return { status: r.status ?? 1, stdout: r.stdout || '', stderr: r.stderr || '' };
}

export function ff(args) {
	return execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { encoding: 'utf8' });
}

export function seconds(file) {
	const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
	return Number(out.trim());
}

export const round = (n) => Math.round(n * 1000) / 1000;
