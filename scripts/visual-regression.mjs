// Visual regression for TRINO storefront routes.
// Playwright screenshots vs pixelmatch baselines (.visual/baseline).
// Usage: node scripts/visual-regression.mjs [--update] [--port 3210]
// Why not Loki: loki 0.35 depends on ink 3.2 + react-reconciler 0.26, both
// incompatible with the project's React 19 (ink's TUI crashes on render).
// This harness achieves the same baseline/diff flow on the working stack.
import { execFileSync, spawn } from 'node:child_process';
import { PNG } from 'pngjs';
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import pixelmatch from 'pixelmatch';

const ROOT = path.resolve(import.meta.dirname, '..');
// Baselines are platform-scoped: Chromium's rasterization differs between
// operating systems (font hinting, antialiasing), so a Windows baseline can
// never match a Linux CI render. Each environment compares against its own
// baseline; a missing one is captured on first run instead of failing.
const BASELINE_DIR = path.join(ROOT, '.visual', 'baseline', process.platform);
const CURRENT_DIR = path.join(ROOT, '.visual', 'current');
const DIFF_DIR = path.join(ROOT, '.visual', 'diff');
const UPDATE = process.argv.includes('--update');
const portIdx = process.argv.indexOf('--port');
const PORT = portIdx >= 0 ? process.argv[portIdx + 1] : '3210';
const BASE_URL = `http://localhost:${PORT}`;
const VIEWPORT = { width: 1440, height: 900 };
const PIXEL_THRESHOLD = 0.05;

const ROUTES = [
	{ name: 'home', path: '/es-AR' },
	{ name: 'catalog', path: '/es-AR/tienda' },
];

function ensureDirs() {
	for (const dir of [BASELINE_DIR, CURRENT_DIR, DIFF_DIR]) fs.mkdirSync(dir, { recursive: true });
}

function startServer() {
	const nextBin = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');
	const child = spawn(process.execPath, [nextBin, 'start', '-p', PORT], {
		cwd: ROOT,
		stdio: 'ignore',
		detached: true,
		shell: process.platform === 'win32',
	});
	child.unref();
	return child;
}

function stopServer(child) {
	if (!child) return;
	try {
		if (process.platform === 'win32')
			execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
		else process.kill(-child.pid);
	} catch {
		// server already exited
	}
}

async function waitForServer(url, timeoutMs = 60000) {
	const started = Date.now();
	while (Date.now() - started < timeoutMs) {
		try {
			const res = await fetch(url);
			if (res.status < 500) return;
		} catch {
			// not up yet
		}
		await new Promise((r) => setTimeout(r, 500));
	}
	throw new Error(`server did not start at ${url}`);
}

function shotPath(dir, name) {
	return path.join(dir, `${name}.png`);
}

async function run() {
	ensureDirs();
	const hasServer = process.argv.includes('--no-server');
	const server = hasServer ? null : startServer();
	if (server) await waitForServer(BASE_URL);
	let failures = 0;
	try {
		const browser = await chromium.launch();
		const page = await browser.newPage({ viewport: VIEWPORT });
		for (const route of ROUTES) {
			await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'networkidle', timeout: 60000 });
			await page.evaluate(() => document.fonts.ready);
			await page.addStyleTag({
				content:
					'*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important}',
			});
			const current = shotPath(CURRENT_DIR, route.name);
			await page.screenshot({ path: current, fullPage: false });

			const baseline = shotPath(BASELINE_DIR, route.name);
			if (UPDATE || !fs.existsSync(baseline)) {
				fs.copyFileSync(current, baseline);
				console.log(`baseline creada: ${route.name}`);
				continue;
			}
			const a = PNG.sync.read(fs.readFileSync(baseline));
			const b = PNG.sync.read(fs.readFileSync(current));
			if (a.width !== b.width || a.height !== b.height) {
				failures++;
				console.log(
					`DIFF tamaño ${route.name}: baseline ${a.width}x${a.height} vs actual ${b.width}x${b.height}`
				);
				continue;
			}
			const diff = new PNG({ width: a.width, height: a.height });
			const badPixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, {
				threshold: PIXEL_THRESHOLD,
			});
			const ratio = badPixels / (a.width * a.height);
			if (ratio > 0.01) {
				failures++;
				fs.writeFileSync(shotPath(DIFF_DIR, route.name), PNG.sync.write(diff));
				console.log(`DIFF ${route.name}: ${(ratio * 100).toFixed(2)}% de píxeles distintos (>1%)`);
			} else {
				console.log(`OK ${route.name}: ${(ratio * 100).toFixed(3)}%`);
			}
		}
		await browser.close();
	} finally {
		stopServer(server);
	}
	console.log(failures === 0 ? 'VISUAL OK' : `VISUAL FAIL (${failures})`);
	process.exitCode = failures === 0 ? 0 : 1;
}

await run();
