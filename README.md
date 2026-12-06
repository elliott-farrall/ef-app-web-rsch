# ef-app-web-rsch

Static academic website (Astro), ported from the Azure Static Web Apps + Azure DevOps setup. Tracking: Linear project "Academic website port (GCP)".

- `site/` — Astro source (content, pages, assets)
- `infrastructure/` — GCP hosting: Cloud Storage site bucket (London) + GitHub Actions deploy identity (WIF); DNS record lives in the ef-mgt-devops records config
