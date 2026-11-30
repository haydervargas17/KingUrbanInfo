// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	output: 'static',
	site: 'https://king-urban-info.king-urban-web.workers.dev',
	build: {
		inlineStylesheets: 'always',
	},
	vite: {
		build: {
			assetsInlineLimit: 0,
		},
	},
});
