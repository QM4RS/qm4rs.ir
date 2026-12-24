import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://qm4rs.github.io',
  base: '/qm4rs.ir',
  output: 'static',
  integrations: [mdx(), sitemap()],
  vite: {plugins:[tailwindcss()]},
  markdown:{shikiConfig:{theme:'github-light',wrap:true}},
});
