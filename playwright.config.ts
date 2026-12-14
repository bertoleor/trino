import { defineConfig, devices } from '@playwright/test';

// AdGuardHome occupies 3000 on some dev machines; override with E2E_PORT.
const PORT = process.env.E2E_PORT ?? '3000';
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
	testDir: './tests/e2e',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	reporter: [['html'], ['list']],
	workers: process.env.CI ? 1 : 4,
	timeout: 120_000,
	retries: process.env.CI ? 2 : 0,
	use: {
		baseURL: BASE_URL,
		trace: 'on-first-retry',
		viewport: { width: 1920, height: 1080 },
		// Security & accessibility
		screenshot: 'only-on-failure',
		colorScheme: 'light',
	},
	webServer: {
		command: `npm start -- -p ${PORT}`,
		url: BASE_URL,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000,
		stdout: 'pipe',
		stderr: 'pipe',
	},
	projects: [
		{
			name: 'Chromium',
			use: {
				...devices['Desktop Chrome'],
				viewport: { width: 1920, height: 1080 },
				headless: process.env.CI === 'true',
			},
		},
		{
			name: 'Firefox',
			use: {
				...devices['Desktop Firefox'],
				viewport: { width: 1920, height: 1080 },
				headless: process.env.CI === 'true',
			},
		},
		{
			name: 'WebKit',
			use: {
				...devices['Desktop Safari'],
				viewport: { width: 1920, height: 1080 },
				headless: process.env.CI === 'true',
			},
		},
	],
});
