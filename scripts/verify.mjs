#!/usr/bin/env node
// Runs every solution's tests in Python, TypeScript and Java.
// Usage: node scripts/verify.mjs [slug ...]   (no slugs = all)
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = resolve(import.meta.dirname, '..', 'solutions');
const LIB = join(ROOT, '_lib');
const CONCURRENCY = 4;
const TIMEOUT_MS = 60_000;

const javaLib = readdirSync(join(LIB, 'java')).map((f) => join(LIB, 'java', f));

/** Each runner returns the test's stdout, or throws. */
const RUNNERS = {
	python: {
		files: ['solution.py', 'test.py'],
		run: (dir) =>
			exec('python3', ['test.py'], dir, { PYTHONPATH: join(LIB, 'python'), PYTHONDONTWRITEBYTECODE: '1' }),
	},
	typescript: {
		files: ['solution.ts', 'test.ts'],
		run: (dir) => exec('node', ['--no-warnings', 'test.ts'], dir),
	},
	java: {
		files: ['Solution.java', 'Test.java'],
		run: async (dir) => {
			const out = mkdtempSync(join(tmpdir(), 'lc-java-'));
			try {
				await exec('javac', ['-nowarn', '-d', out, ...javaLib, 'Solution.java', 'Test.java'], dir);
				return await exec('java', ['-cp', out, 'Test'], dir);
			} finally {
				rmSync(out, { recursive: true, force: true });
			}
		},
	},
};

async function exec(command, args, cwd, env = {}) {
	const { stdout } = await run(command, args, { cwd, timeout: TIMEOUT_MS, env: { ...process.env, ...env } });
	return stdout;
}

async function verify(slug) {
	const dir = join(ROOT, slug);
	const results = {};
	for (const [language, runner] of Object.entries(RUNNERS)) {
		const missing = runner.files.filter((f) => !existsSync(join(dir, f)));
		if (missing.length) {
			results[language] = `missing ${missing.join(', ')}`;
			continue;
		}
		try {
			const stdout = await runner.run(dir);
			results[language] = stdout.trim().endsWith('ok') ? null : 'did not print "ok"';
		} catch (error) {
			results[language] = (error.stderr || error.message).trim();
		}
	}
	return { slug, results };
}

const requested = process.argv.slice(2);
const slugs = requested.length
	? requested
	: readdirSync(ROOT, { withFileTypes: true })
			.filter((d) => d.isDirectory() && d.name !== '_lib')
			.map((d) => d.name)
			.sort();

const queue = [...slugs];
const reports = [];
await Promise.all(
	Array.from({ length: CONCURRENCY }, async () => {
		for (let slug = queue.shift(); slug; slug = queue.shift()) reports.push(await verify(slug));
	}),
);
reports.sort((a, b) => a.slug.localeCompare(b.slug));

let failures = 0;
for (const { slug, results } of reports) {
	const cells = Object.entries(results).map(([language, error]) => `${language} ${error ? 'FAIL' : 'PASS'}`);
	console.log(`${slug.padEnd(52)} ${cells.join('   ')}`);
	for (const [language, error] of Object.entries(results)) {
		if (!error) continue;
		failures++;
		console.log(`  [${language}] ${error.split('\n').join('\n    ')}`);
	}
}
const total = reports.length * Object.keys(RUNNERS).length;
console.log(`\n${total - failures}/${total} passed across ${reports.length} problem(s)`);
process.exit(failures ? 1 : 0);
