# Implementation report — DənizServis SEO

Date:2026-12-04. Branch:**dev only**. Starting commit0f3e10d. Production release, DNS, Email Routing, WAF and paid services untouched. Original brief/screenshots/env/builds not committed. No fixed ranking, indexing or AI placement guarantee.

## Delivered engineering changes

1. Existing working SEO foundations preserved:21public URLs, canonical origin, static content, production sitemap, intentional privacy/preview noindex and real404.
2. Canonical helper rejects foreign/ambiguous/tracking-bearing paths. Service metadata uses one typed source and relevant social images. Homepage title clarifies Baku and both appliance services.
3. Shared conservative service-area facts and verified social profiles added to truthful Organization/Service graphs. Stable entity IDs; no invented office, hours, reviews, authorization or warranty duration.
4. Both service pages now link to four relevant published guides and the blog hub using ordinary HTML anchors; full graph validated from homepage.
5. Blog listing server/client boundary sends only card summaries, not all article bodies/references. Existing filters, pagination, translations and visual treatment preserved.
6. Hero eager/high-priority loading and accurate service-card image sizes; narrow immutable hashed-asset caching. Unused Resend dependency removed; no new paid service.
7. Form attempt/success/error events added without changing fields, validation or provider flow. A provider-accepted response is required for success; no private form values sent to analytics. Small device-select placeholder contrast repair, no layout change.
8. `seo:audit` and CI now exercise both production and preview exports, verify noindex/sitemap policy, local assets/srcsets, internal links/anchors and schema references. Existing suite extended, not replaced.
9. Twelve requested audit/research/operations documents plus sequential implementation plan; no low-quality brand/district pages or mass articles generated.

## Files — implementation inventory

| Group | Modified / added |
| --- | --- |
| Canonical/metadata/business | src/config/seo.ts; new src/config/routes.ts, business.ts; src/lib/seo.ts, seo.test.ts, dishwasher-seo.ts, washing-machine-seo.ts; src/data/dishwasher.ts, washing-machine.ts; src/app/layout.tsx |
| Contextual links | new src/components/ServiceReading.tsx + .test.ts; DishwasherServicePage.tsx, WashingMachineServicePage.tsx and shared .module.css |
| Loading/listing | Hero.tsx, ServiceHero.tsx, HomeShowcase.tsx; blog/BlogIndex.tsx, BlogCard.tsx, new BlogLibrary.tsx; blog/Blog.test.ts |
| Conversion/accessibility | BookingForm.tsx + .test.ts; src/lib/analytics.ts + .test.ts; DeviceTypeSelect.module.css |
| QA/build | scripts/check-seo.mjs; new scripts/seo-audit.mjs; scripts/serve-static.mjs optional gzip/managed-baseline QA; .github/workflows/ci.yml; package.json/lock; public/_headers; next.config.ts comment; GITHUB_WORKFLOW.md |
| Documentation | docs/seo/AUDIT.md, KEYWORD_MAP.md, COMPETITOR_ANALYSIS.md, CONTENT_STRATEGY.md, TECHNICAL_SEO.md, CLOUDFLARE_CHECKLIST.md, GOOGLE_SEARCH_CONSOLE_CHECKLIST.md, LOCAL_SEO_CHECKLIST.md, AI_SEARCH_CHECKLIST.md, TEST_REPORT.md, IMPLEMENTATION_REPORT.md, 90_DAY_ROADMAP.md; IMPLEMENTATION_PLAN.md |

Service modified dates reflect actual contextual-content changes on2026-12-04. No historical article publication dates invented. Existing routes and form endpoint unchanged.

## Results and boundaries

See [test evidence](TEST_REPORT.md) for exact commands and before/after tables. All ten commercial mobile/desktop Lighthouse SEO audits scored100. Initial uncompressed home performance73→76; compressed comparison93→92, so no proven speed gain under compressed conditions. Listing compressed JS reduced about4.8%. Final sequential compressed home/washer/dishwasher performance92/94/93, SEO100and accessibility100 on all three. All207tests, lint, types, server build and production/preview/static SEO audit pass. These are local one-run lab measurements, not field p75 or ranking outcomes; LCP remains above the2.5s target.

Live root/robots/sitemap spot checks remain accessible to diagnostic crawler-labelled requests. No confirmed production-wide crawler outage was found. The supplied six exclusions cannot be mapped to URLs without GSC evidence, so they are not represented as fixed. Noindex on privacy/preview and404 for nonexistent URLs are intentional.

## Analytics setup and honest conversion meaning

- Existing optional GA4 stays opt-in. No measurement ID was supplied/activated by this task. Add your existing public `G-…` ID as NEXT_PUBLIC_GA_ID separately per approved environment, rebuild and verify consent; no API secret required in client.
- Events: phone_click, whatsapp_click, service_page_view, service_form_submit, service_form_success, service_form_error. Legacy contact_form_submit remains after success for compatibility. Mark **service_form_success only** as the form key event to avoid double-counting legacy + new events. An attempt/error is not a conversion.
- Success means FormSubmit accepted the request, not guaranteed inbox receipt. Owner must verify mailbox delivery separately. No test email sent by this delivery.
- No form name/phone/message/address/email, arbitrary labels or exception text included in event payloads. Queries/fragments removed; blog paths aggregate to /blog. Consent denial suppresses events.
- Current privacy policy intentionally strips raw referrer/query information. Thus complete organic/paid/direct/referral/AI campaign attribution is **not implemented or claimed**. Start with GSC organic data, Cloudflare AI reports and aggregate owner enquiries. Before adding bounded UTM/referral collection, agree a PII-safe allowlist, retention/consent and privacy disclosure; do not enable automatic enhanced form tracking/raw URL collection without review.
- In GA DebugView after consent, verify controlled test actions; do not enable PII-capturing Enhanced Measurement form events. Restrict field access/retention. GA dashboard configuration was not performed here.

## Owner actions / external blockers

1. Export exact six GSC URLs and indexed/live inspection data. Apply [GSC checklist](GOOGLE_SEARCH_CONSOLE_CHECKLIST.md); validate legitimate noindex/404 separately from errors.
2. Match any403 to actual Cloudflare Security Events/Ray/rule. Follow [Free-plan scoped checklist](CLOUDFLARE_CHECKLIST.md), not a spoofable-UA allow rule or global protection shutdown.
3. Review the observed two-hop HTTP-www redirect and configure supported one-hop host/scheme rule preserving paths/queries. No dashboard rule changed here.
4. Confirm service models/areas, warranty details and hours before publishing additional claims; establish genuine author/reviewer records and authentic work photographs.
5. Verify GBP/Bing ownership, directories and real reviews through [local checklist](LOCAL_SEO_CHECKLIST.md).
6. Review field CWV and real enquiries; schedule development-tool security updates (full npm audit has pre-existing warnings, production audit0). No paid upgrade needed for delivered changes.

## Release and rollback

1. Review dev diff, local QA reports and Cloudflare dev preview. Preview should stay noindex; sitemap empty. CI Validate and Release policy must pass.
2. Prepare a **draft dev → prod PR** for review only. This task does not authorize merging/releasing it. Do not push directly to prod or change Pages production branch.
3. After separate release approval, normal merge commit through passing PR. Pages prod builds `npm run build`, output out; not the local seo:audit command. Check live headers/canonical/XML/true404/contact, consent and real delivery after deployment.
4. If regressions occur, owner can roll back to the known-good Pages production deployment. Then create a normal Git revert on dev, rerun CI and release via a reviewed dev→prod PR. Do not reset/force-push or redirect all errors to homepage. Reverting code does not revert unseen dashboard rules; restore only the precise saved rule if needed.

Remaining work is specific and evidence-dependent, not hidden: real GSC causes, Cloudflare/GBP/GA configuration, genuine business policy evidence, field CWV and delivery confirmation. This repository work improves eligibility and maintainability; it cannot compel Google/AI systems to index, cite or rank the business.
