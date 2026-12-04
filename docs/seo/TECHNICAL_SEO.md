# Technical SEO maintenance

Architecture: Next.js 16.4.6 App Router; `npm run build` invokes the isolated static builder. `NEXT_PUBLIC_STATIC_EXPORT=true` enables `output: "export"` in that copy, custom local WebP image loader and `out/`. `build:server` remains an additional compatibility check, not the Pages deploy command. No server-side middleware, SMTP API or dynamic Next image endpoint required. Form submits directly to FormSubmit.

## Sources of truth

- `src/config/routes.ts`: five public main paths + intentional privacy route; unit test prevents drift from `seoPages`.
- `src/config/seo.ts`: canonical origin, unique main metadata and deployment indexing policy.
- `src/lib/seo.ts`: validated absolute paths, metadata/OG/Twitter, truthful shared Organization.
- `src/data/blog.ts`: published slugs, image references and content. `generateStaticParams`, sitemap and export QA consume actual records.
- `src/config/contact.ts` / `business.ts`: contact/social profiles and conservative confirmed service areas. No street office/hours/ratings invented.
- `src/app/sitemap.ts`: 21 public URLs at this delivery; privacy excluded. Real service-content modification dates only. Do not stamp every deployment date on all URLs.

## Indexing matrix

| Export | Public pages | Privacy / missing page | Sitemap |
| --- | --- | --- | --- |
| Production, CF branch prod | index, follow | noindex | 21 canonical production URLs |
| Preview, CF branch dev/feature | noindex, follow | noindex | empty urlset, no robots sitemap declaration |
| Local development | noindex | noindex | no production-indexable assumption |

`CF_PAGES_BRANCH` is checked before an explicit public environment flag, so setting `NEXT_PUBLIC_DEPLOYMENT_ENV=production` cannot accidentally index a dev Pages build. Pages preview response headers add noindex protection. Do not apply one indexable export unchanged to all domains or disable preview rules. robots continues to allow public resources: noindex needs to be read, and robots is not access control.

## Metadata and structured data

Production canonical origin https://denizservis.az; root slash normalized, no query/hash/traversal/foreign origin accepted. Unique static titles/descriptions and one H1 checked on every HTML page; Azerbaijani `lang=az`, OG locale az_AZ, relevant local images and Twitter large-image cards. Client translations use the same URL and do not create independent indexable language routes; do not fabricate hreflang URLs.

Organization `/#business`, WebSite `/#website` where used, Service and WebPage entity IDs remain stable. Verified sameAs profiles and Bakı/Masazır/Abşeron areas share config. Existing Service/FAQ/Breadcrumb graphs retained; reference IDs and visible FAQ answers checked. No incomplete LocalBusiness with made-up address, AggregateRating, reviews, manufacturer authorization or unknown dates/authors. External Schema.org / Google validators still require manual public-preview validation; local JSON parsing is not a rich-result eligibility guarantee.

## Performance changes

- Hero images are eager and fetchPriority high (Next 16 deprecates priority); no competing speculative full-image preload.
- Home service cards request the actual 225px/270px CSS image width rather than viewport-wide source candidates.
- Blog index is a Server Component passing only card summaries to the interactive library; full bodies/references do not enter its JS bundle.
- Self-hosted Manrope/font swap and existing dimensions preserved; no render-blocking analytics before consent.
- Immutable cache only on content-hashed `/_next/static/*`, not HTML, robots, sitemap or non-hashed media names.
- Unused Resend removed; FormSubmit validation/honeypot/acceptance handling unchanged.

## Repeatable checks

```sh
npm ci
npm run check:repo
npm run lint
npm run typecheck
npm test
npm run build:server
npm run seo:audit
```

`seo:audit` builds a production-mode export, validates it, builds a dev/preview export and checks every noindex plus empty sitemap, then restores a production-mode **local QA artifact**, even if preview checks fail. Never use this QA environment override to deploy dev as production. CI runs it; deploy build stays `npm run build` and uses Cloudflare's actual branch environment.

Export checks: sitemap unique/exact inventory, canonical metadata, HTML language/H1, JSON-LD syntax/entity references, public content, existing forms/contact, local links and anchor IDs, source/srcset assets, styles/scripts/fonts, missing page, preview headers, no development URLs in public href/src, full reachability from homepage. They do not emulate Cloudflare rules; live redirects/security require the companion dashboard checklist.

Run local HTTP checks with `npm run preview:static`, then `SEO_TEST_BASE_URL=http://127.0.0.1:3001 npm run check:seo`. Lighthouse `npm run audit:lighthouse:seo` measures SEO on five commercial pages, mobile/desktop; its label is explicitly **not** a performance score. Full mobile performance command/conditions are in TEST_REPORT.md. Generated reports/screenshots remain ignored under qa/.

Sources: [Cloudflare static serving](https://developers.cloudflare.com/pages/configuration/serving-pages/), [headers](https://developers.cloudflare.com/pages/configuration/headers/), [redirect limits](https://developers.cloudflare.com/pages/configuration/redirects/). Read installed Next docs before future API changes.
