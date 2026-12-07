# Evidence audit — 4 dekabr 2026

Inspected before implementation: package/config, App Router routes, metadata helpers, sitemap/robots, headers, JSON-LD, service/article data, navigation, forms, analytics, static image builder, fonts, unit/export tests, CI, existing historical SEO documents. Baseline commit: 0f3e10d (dev/prod at start). Next 16.4.6, React 19.3.1, static export prepared in an isolated directory; no server middleware is available on Pages.

## Verified production baseline

21 sitemap URLs, each HTTP 200 and no accidental noindex. /mexfilik and 404 intentionally noindex, excluded from sitemap. robots permits public pages and blocks /api/. XML Content-Type correct. Googlebot/OAI-SearchBot/GPTBot/ClaudeBot/PerplexityBot-labelled requests returned actual HTML/200 from the diagnostic IP; this does NOT authenticate actual crawler IP access. Cloudflare JS detection injection is not itself a blocking page. Root canonical trailing-slash difference normalizes to the same URL, not a defect. HTTP → HTTPS and www → apex work; HTTP www uses two permanent hops. DNS resolves via 1.1.1.1 and 8.8.8.8. TLS trusted, expiry 2027-01-30. These read-only results were collected earlier in this conversation on 2026-12-04; dashboard access unavailable.

## Findings

| ID | Severity | Evidence / source | Fix | Implementation state |
| --- | --- | --- | --- | --- |
| SEO01 | P0 coverage | check:seo.mjs hardcodes main route list; no complete preview-export CI pass or crawlability graph check | shared inventory + repeatable audit and preview assertions | implemented, production/preview export checks pass |
| SEO02 | P0 hardening | metadataForPage accepts arbitrary string paths; service metadata duplicated in config/data | validate local canonical paths, unify service metadata | implemented, unit and HTML checks pass |
| SEO03 | P1 | organizationNode omits verified contact.socialLinks; service schemas only Bakı, home FAQ also confirmed Masazır/Abşeron | shared conservative service-area facts, sameAs | implemented, no invented address/hours |
| SEO04 | P1 | service components lack contextual article/pricing links; blog ring already crawlable | appliance-specific reading block; retain complete article ring | implemented, all21public pages reachable |
| SEO05 | P1 | BlogIndex client imports complete article bodies; BlogCard imports blog.ts helper | pass summaries from server; type-only card import | implemented, listing JS smaller; HTML prop overhead documented |
| SEO06 | P1 | form only emits contact_form_submit after success; analyticsContext excludes /blog routes | separate submit/success/error, allowlisted/aggregated paths, no PII | implemented; consent/PII checks pass; GA activation external |
| SEO07 | P1 | public/_headers lacks explicit immutable policy for hashed assets | narrow cache rule for /_next/static only | implemented, no HTML cache override |
| SEO08 | P1 | resend dependency remains but no imports/API endpoint | remove only unused provider dependency | implemented, FormSubmit retained |
| SEO09 | P1 external | supplied GSC: 1 noindex, 1 404, 2 crawled/not indexed, 1 discovered/not indexed, 1 403; affected URLs absent | owner export + URL Inspection/security events | blocked by evidence, not diagnosed |
| SEO10 | P2 external | HTTP www two-hop redirect; no Pages _redirects file | apex canonical and Cloudflare single-rule manual checklist, preserve queries | manual, no unsafe global catch-all |
| SEO11 | P1 verification | no authenticated GBP, CrUX field data, GA ID or detailed warranty policy | owner checklist; no invented facts/metrics | manual |
| SEO12 | P1 | Lighthouse finds no explicit fetchpriority on hero; service cards225px but request oversized sources | eager/high-priority hero, correct sizes; measure compressed and uncompressed separately | implemented; lab/field limitations in TEST_REPORT |
| SEO13 | P1 accessibility | service device placeholder #697b8e has4.34:1 contrast in Lighthouse | darken to #586c80, preserve form layout/fields | implemented; final Lighthouse rerun |
| SEO14 | P2 maintenance | full npm audit8dev-tool warnings; omit=dev audit0 | narrow dependency-maintenance follow-up, no force upgrade | documented, not fixed by SEO work |

No confirmed P0 production crawler outage found. Existing tests already cover canonical/robots/schema/H1/links/images/forms extensively; extend rather than replace. Existing historical SEO_*.md are snapshots, not proof of current status.

## Baseline metrics

User-provided GSC 28-day baseline: 12 clicks, 86 impressions, CTR 14%, position 8.7, 20 indexed, 6 excluded, 21 sitemap URLs. Exact dates and URL lists unavailable; do not combine totals as if they had identical populations.

Local production export contains22HTML pages (21public plus privacy). [TEST_REPORT.md](TEST_REPORT.md) records actual before/after lab metrics and coverage gaps, including an unfavorable compressed one-run comparison; no fabricated speed/ranking improvement. Field LCP/INP/CLS unavailable. AI covers are conceptual, not authentic service evidence.
