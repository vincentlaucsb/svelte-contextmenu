import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    prerender: {
      handleMissingId({ id, path, message }) {
        if (!path.endsWith('/playground/') || !id.startsWith('v1=')) throw new Error(message);
      },
    },
    paths: { base: process.env.BASE_PATH || '' },
  },
};
