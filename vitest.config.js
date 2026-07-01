import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@': resolve(__dirname, '.'),
			'~': resolve(__dirname, './tests'),
		},
	},
	test: {
		globals: true,
		environment: 'happy-dom',
		setupFiles: ['./tests/setup.js'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'html', 'json'],
			exclude: [
				'node_modules/',
				'tests/',
				'**/*.config.js',
				'**/index.js',
			],
		},
		include: ['tests/unit/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}', 'tests/integration/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
		exclude: [
			'node_modules',
			'dist',
			'.idea',
			'.git',
			'.cache',
			'tests/browser',
		],
	},
});
