# Wix migration plan

1. Inventory Wix pages, articles, downloads, metadata, media, redirects and outbound links. Ask the KOSTAF Wix administrator for exports where available and verify access and usage rights.
2. Review the [sitemap](sitemap.md) with KOSTAF. Record each legacy URL, approved canonical destination, disposition and verification result. Match articles by content identity before assigning new slugs. Preserve approved paths and add permanent redirects for moved pages.
3. Integrate approved copy, images, metadata and downloads. Verify content, responsive layouts, accessibility and external destinations on private staging.
4. Evaluate organization-controlled Cloudflare Pages or a static host with equivalent SPA routing. Use Node 24, build with `npm run build`, and serve `dist/`. Cloudflare Pages provides a SPA fallback when there is no top-level `404.html`. Verify legacy redirects, deep links, and the production HTTP behavior of unknown URLs before release. [Cloudflare Pages serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
5. Obtain staging acceptance and a scheduled cutover. Record current DNS, preserve mail records, verify apex and www behavior, TLS and redirects, and prepare rollback. Switch production only after authorization. Retain Wix access through the rollback window.

Hosting registration, publication and DNS changes are deferred until release planning.
