# AutomateThis

Astro generates a static Cloudflare Pages site in `dist/`. The HTML includes the content and navigation. Small scripts enhance the mobile menu, project filters and scrolling ribbons. Calls use the existing email address. No API, server runtime, form handler or secrets are required.

## Local review

Use a supported Node LTS release and run `npm ci` on a fresh checkout. Run `npm run dev` and open http://localhost:4321/. For a production preview, run `npx astro check`, `npm run build` and `npm run preview`. Use the local URL printed by Astro.

Check the homepage, /work/, /team/, /blog/, service pages and project pages at 1440, 768 and 390 px. Test keyboard navigation, Escape, mobile Menu, each service filter, scrolling in both directions, pause, touch, reduced motion, and contact links. Disable JavaScript to verify access to the full collection.

## Content

- Edit `src/lib/catalog.ts` for services, company names, optional local marks, card copy, illustrations, categories and linked metrics. The catalog order determines display order. Set `home: true` for a featured project.
- Add matching technical details to `src/content/caseStudies/<slug>.md`. The build checks the catalog against the collection. Keep existing slugs for inbound links. Set the category to consulting, foundry or founder according to the actual engagement.
- Copy `src/content/blog/example-post.mdx` to a new filename and set draft to false to publish an Insight at /blog/<slug>/. Insights is hidden for now. Once there are two or three posts, add the `/blog/` link back to `src/components/layout/Header.astro` and `src/components/layout/Footer.astro`, and remove the sitemap filter in `astro.config.mjs`.
- Project art in `public/art/` is illustrative. The Palantir mark comes from Simple Icons via react-icons. Other company names are typeset until approved artwork is available.
- The sitemap integration regenerates `/sitemap-index.xml` on build. Redirects for /about, /contact, /services and /sitemap.xml live in `public/_redirects`. Unknown URLs get `src/pages/404.astro`; without it, Cloudflare Pages serves the homepage instead.
- Update `src/pages/privacy.astro` whenever a tracking script, embed or booking tool changes.

## Cloudflare Pages after approval

Keep the existing project and `wrangler.toml`. Build with `npm run build` and use `dist` as the output directory. For direct upload, run `npx wrangler pages deploy dist --project-name automatethis` from the project root only after reviewing the preview and checking the intended branch. If the project is Git-connected, pushing to its production branch can publish automatically.
