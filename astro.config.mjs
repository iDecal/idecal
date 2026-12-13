import { defineConfig } from 'astro/config';

// Cloudflare Pages serves the generated dist directory as a static site.
export default defineConfig({
  site: 'https://idecal.vn',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [{
    name: 'idecal-block-library',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({
            pattern: '/thu-vien-component',
            entrypoint: './src/previews/BlockLibrary.astro',
          });
        }
      },
    },
  }],
});
