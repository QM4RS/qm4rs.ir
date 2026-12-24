# qm4rs.ir
Mahdi Karzari's personal website. Astro, TypeScript, Markdown/MDX, Tailwind, Pagefind and GitHub Pages.

## Develop
```sh
npm ci
npm run dev
npm run build
npm test
```
Content lives in src/content/{blog,projects,research}. Entry metadata is validated; draft entries are excluded from public pages. The blog contains full authored articles only, not social-feed captions, announcements, or reposts. Import the original document text and figures into Markdown/MDX, retaining its source link, technical substance, and original figures. Blog articles are published as full English translations; the original documents remain unchanged. No private information or credentials are required.

The GitHub Pages deployment uses the project base /qm4rs.ir. For a custom domain update the site/base values and Pages configuration, then rebuild. 
