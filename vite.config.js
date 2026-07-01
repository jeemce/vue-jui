import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@': resolve(__dirname, '.'),
		},
	},
	build: {
		lib: {
			entry: resolve(__dirname, 'index.js'),
			name: 'VueJui',
			fileName: (format) => `vue-jui.${format}.js`,
			formats: ['es', 'cjs'],
		},
		rollupOptions: {
			external: ['vue', 'jquery', 'jquery-ui'],
			output: {
				globals: {
					vue: 'Vue',
					jquery: '$',
					'jquery-ui': 'jQueryUI',
				},
				assetFileNames: (assetInfo) => {
					const info = assetInfo.name.split('.');
					const ext = info[info.length - 1];
					return `assets/[name][extname]`;
				},
			},
		},
		minify: true,
		sourcemap: true,
		emptyOutDir: true,
	},
	optimizeDeps: {
		exclude: ['vue', 'jquery', 'jquery-ui'],
	},
});
