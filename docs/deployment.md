# Deployment

The project is ready for a Node-compatible Next.js host after the launch requirements are resolved. It has not been deployed.

## Vercel

Import the source repository as a Next.js project. Use a supported Node version >=22. The normal build command is npm run build. Set the variables from .env.example in the hosting secret manager.

Set NEXT_PUBLIC_SITE_URL and SITE_ORIGIN to the exact HTTPS origin. Public variables are baked in at build time, so rebuild after changing them. Configure support delivery and shared Redis. Confirm Turnstile keys are both set or both omitted.

The optional attachment limit is 4 MB; confirm the host's total request-body limit accommodates the multipart wrapper.

## Other Node hosting / approved AWS

Run npm ci, npm run build, then npm run start behind an HTTPS reverse proxy. The current start command binds to 127.0.0.1; change the binding to 0.0.0.0 only when the selected container or network architecture requires it. The reverse proxy must overwrite forwarded IP headers.

Use persistent shared Redis for rate limits and idempotency. Do not rely on process memory across replicas or restarts. No persistent local customer-data disk is needed.

## Domain and indexing

Configure the chosen host's required DNS records only after approval. Verify HTTPS, redirect behavior, canonical URLs, social image, and the exact allowed origin.

Keep staging private at the host access-control level. robots.txt and noindex are indexing controls, not authentication.

After business approval and final content review, set NEXT_PUBLIC_BUSINESS_APPROVED=true and NEXT_PUBLIC_SITE_INDEXABLE=true, then rebuild. The sitemap otherwise remains empty and robots disallows indexing.

## Launch checks

Run npm run check:launch after setting local environment values for validation. It intentionally fails on an unconfigured preview. Complete the human requirements in launch-requirements.md too; environment checks cannot verify business facts or policies.
