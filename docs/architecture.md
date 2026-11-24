# Architecture

Vite builds a static single-page app. React Router renders views inside SiteLayout, which provides Header, responsive navigation, PageContainer and Footer. The route inventory lives in `src/data/pages.ts` and feeds both routing and navigation. Unknown paths show an in-app fallback. Production hosting must serve the application entry point for deep links.

Use `src/pages/` for route-level composition, `src/components/` for shared elements, and `src/features/` for domain-specific UI. ArticleCard accepts a slug and text. ProgramCard accepts the approved internal destination and display text. Both render without image files.

Start with client-approved static content and assets. Keep content records separate from presentation as real content is added. If a CMS is approved later, keep stable slugs and adapt the content source behind the existing view inputs. Review editorial preview, permissions, schema and SEO requirements before choosing an integration.
