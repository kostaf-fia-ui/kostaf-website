# Technical decisions

- **Static-first delivery.** Vite produces static assets and React Router handles in-app navigation. Revisit rendering after the client confirms article discovery and SEO requirements.
- **Legacy path retention.** Use known Wix paths for the requested placeholder pages. Article detail uses the provisional `/articles/:slug` pattern. Redirect mappings require a content inventory.
- **Development baseline.** Use Node 24 locally and in CI, npm with a committed lockfile, and read-only repository permissions for CI validation.
- **Client ownership.** Create the private repository under the verified KOSTAF GitHub organization once authorized access is available. Designate at least two trusted owners using individual accounts, enable 2FA, and store recovery material in KOSTAF's password manager.
- **Reference assumptions.** The brief and public Wix sitemap informed the placeholders. Designs, assets, workbook and production routing decisions are pending.
