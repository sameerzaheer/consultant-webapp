# AutomateThis

Astro generates a static Cloudflare Pages site in `dist/`. The HTML includes the content and navigation. Small scripts enhance the mobile menu, project filters and scrolling ribbons. Calls use the existing email address. No API, server runtime, form handler or secrets are required.

## Local review

Use a supported Node LTS release and run `npm ci` on a fresh checkout. Run `npm run dev` and open http://localhost:4321/. For a production preview, run `npx astro check`, `npm run build` and `npm run preview`. Use the local URL printed by Astro.

Check the homepage, /work/, /team/, /blog/, service pages and project pages at 1440, 768 and 390 px. Test keyboard navigation, Escape, mobile Menu, each service filter, scrolling in both directions, pause, touch, reduced motion, and contact links. Disable JavaScript to verify access to the full collection.

## Content

- Edit `src/lib/catalog.ts` for services, company names, relationship labels, optional local marks, card copy, illustrations, categories and linked metrics. The catalog order determines display order. Set `home: true` for a featured project.
- Add matching technical details to `src/content/caseStudies/<slug>.md`. The build checks the catalog against the collection. Keep existing slugs for inbound links. Set the category to consulting, foundry or founder according to the actual engagement.
- Copy `src/content/blog/example-post.mdx` to a new filename and set draft to false to publish an Insight at /blog/<slug>/.
- Project art in `public/art/` is illustrative. The Palantir mark comes from Simple Icons via react-icons. Other company names are typeset until approved artwork is available.
- The sitemap integration regenerates `/sitemap-index.xml` on build. Legacy /about, /contact and /services redirects live in `public/_redirects`.

## Cloudflare Pages after approval

Keep the existing project and `wrangler.toml`. Build with `npm run build` and use `dist` as the output directory. For direct upload, run `npx wrangler pages deploy dist --project-name automatethis` from the project root only after reviewing the preview and checking the intended branch. If the project is Git-connected, pushing to its production branch can publish automatically.
