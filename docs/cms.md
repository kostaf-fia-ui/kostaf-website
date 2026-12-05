# KOSTAF Content Studio

The CMS is available at `/admin`. It edits Recruitment, Student Corner, Taxplore UI, and the Fiscal's Lab and RUJAK article archives. Changes are written to the GitHub repository, so the normal Vercel deployment updates the public site.

## Local setup

Copy `.env.example` to `.env.local`, set `CMS_ADMIN_PASSWORD` and a long random `CMS_SESSION_SECRET`, then run `npm run dev`. `CMS_LOCAL_MODE=true` writes content files in this checkout, so local edits can be reviewed and committed normally. `.env.local` is ignored by Git.

## Production setup

Add these private environment variables to the Vercel project, then redeploy:

- `CMS_ADMIN_USERNAME`: superuser name, defaults to `admin`.
- `CMS_ADMIN_PASSWORD`: superuser password. Use a stronger password before opening the CMS to others.
- `CMS_SESSION_SECRET`: a random string of at least 32 bytes.
- `CMS_GITHUB_TOKEN`: a fine-grained GitHub personal access token with **Contents: Read and write** access restricted to `kostaf-fia-ui/kostaf-website`.

Do not set `CMS_LOCAL_MODE` in production. Never use a `VITE_` prefix for these variables. The API sends an HttpOnly, SameSite=Strict session cookie and verifies the request origin for writes. CMS updates commit directly to `main`; GitHub's Vercel integration then deploys the change. If two admins edit the same file, the later save is rejected until the page is reloaded.

Image paths can refer to files already in `public/assets`. For Student Corner folder photos, enter the filename in `public/assets/home`. Image uploads are not yet supported; add new assets to the repository before referencing them in the CMS. Taxplore's large poster images contain baked-in text, so changing that text requires replacing the corresponding artwork file.
