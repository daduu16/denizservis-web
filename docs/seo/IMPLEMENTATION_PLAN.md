# SEO iş planı — 4 dekabr 2026

Scope: dev only. No prod push/deploy, DNS/WAF mutation or paid service. Existing design, FormSubmit, phone and WhatsApp preserved. Work sequentially; one delivery branch, not separate chats.

| Task | Priority | Acceptance | State |
| --- | --- | --- | --- |
| T01 Inventory + evidence baseline | P0 | source audit, live HTTP evidence, before lab metrics | complete |
| T02 Metadata + crawl regression | P0 | typed canonical paths, unique metadata, preview test export, seo:audit in CI | complete |
| T03 Business facts + semantic links | P1 | verified social/area schema, service → article links, no invented address/hours | complete |
| T04 Performance + conversions | P1 | lighter blog payload, cache policy, success/error events without PII, after lab metrics | complete; field CWV remains unverified |
| T05 Research + owner instructions | P1/P2 | 12 requested docs, URL-specific GSC unknowns explicit, brand/location backlog | complete; external owner actions documented |
| T06 Final QA + dev publication | P0 | lint/types/tests/server/static/preview/SEO, clean repo, review PR only, no release | local verification complete (207tests); dev-only publication and draft review PR, remote status tracked there |

Decisions: preserve 21 indexable URLs and privacy noindex; no doorway pages or mass articles. Existing user-confirmed badge does not establish a warranty duration. Model expertise, opening hours, GBP and GA ID need owner evidence. No fabricated publication dates for old content; leave unknown dates absent. External baseline numbers are user supplied, not authenticated GSC readings.
