// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env file
dotenv.config({ path: resolve(process.cwd(), '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
	testDir: './tests/browser',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: 'list',
	use: {
		trace: 'on-first-retry',
	},

	projects: [
		{
			name: 'Google Chrome',
			use: {
				...devices['Desktop Chrome'],
				launchOptions: {
					executablePath: process.env.CHROME_EXECUTABLE_PATH || undefined,
				},
			},
		},
		// Firefox Nightly dinonaktifkan karena masalah kompabilitas
		// {
		// 	name: 'Firefox Nightly',
		// 	use: {
		// 		...devices['Desktop Firefox'],
		// 		headless: false,
		// 		launchOptions: {
		// 			executablePath: process.env.FIREFOX_EXECUTABLE_PATH || undefined,
		// 		},
		// 	},
		// },
	],
});
