# Verification report — 2026-12-04

Scope: dev changes and local static production/preview exports, **not a production deployment**. Tests mock external submissions; no real email or customer enquiry sent. Generated JSON, HTML reports and screenshots are ignored under qa/, not committed.

## Functional / SEO checks

| Check | Evidence / result |
| --- | --- |
| Repository safety | check:repo inspects staged/tracked source; final result recorded with delivery commit |
| Lint / TypeScript | Passing after implementation; final full verification rerun before commit |
| Unit tests | Existing suite extended: canonical guards, shared facts/routes, service/article links, client-summary boundary, analytics consent/context and success-event ordering. Final count below. |
| Normal Next build | build:server passes; no server endpoint required for form |
| Static builds | seo:audit passes production + preview assertions, restores production-mode local out |
| Export inventory | 22 HTML pages:21 public + privacy; true404 separate;21 sitemap URLs;589 ordinary internal links and187 image elements checked |
| Metadata / schema / assets | Unique metadata, production canonicals, H1/lang, JSON-LD parsing and reference IDs, visible FAQ parity, local source/srcset and CSS/script/font existence, no public development URLs |
| Reachability | All21indexable pages reachable from homepage by ordinary HTML links; no client-pagination action required for crawler discovery |
| Preview | Every public page noindex, empty sitemap and no robots sitemap declaration; existing preview HTTP header rules preserved |
| Local HTTP | 22 pages + robots + sitemap return200, missing test path404. This simulates local serving, not Cloudflare WAF/redirect execution. |
| Production read-only spot check | Googlebot, Googlebot-Image, Bingbot and OAI-SearchBot-labelled root fetches:200, actual H1/title HTML, no cf-mitigated header. robots200 text/plain; sitemap200 application/xml; charset=utf-8. UA probes do not authenticate crawler IPs or prove all regions/IPs allowed. |

## Mobile browser smoke tests

Codex in-app browser, local export:

- 390×844 dishwasher service: scrollWidth390, hero fetchpriority high, four reading links and blog hub visible. Click Bosch link → actual Bosch article URL/H1.
- Blog: pagination page2 changes to the next three actual article URLs; current-page indicator updates.
- Blog width320,390,1280: document scrollWidth equals viewport width; no horizontal overflow in tested states.
- Contact at390: enabled submit; empty submit displays name, phone, device and consent errors. No provider request sent; tel/mail destinations remain correct.
- Screenshot: qa/seo-after/service-reading-mobile.png. This is a smoke test, not comprehensive iOS/Android physical-device certification. Existing keyboard/menu/form tests retained; external inbox receipt was not re-tested.

## Lighthouse — comparable conditions and limitations

Lighthouse13.6.0 CLI, HeadlessChrome158, Mac host; mobile412×823, DPR1.75, simulated150ms RTT /1638.4Kbps /4× CPU slowdown, fresh browser/storage. One recorded run per configuration; no statistical significance claimed. Full performance runs used the same flags and settings before/after; SEO-only script audits are explicitly not performance measurements.

| Home measurement | Performance | SEO | Accessibility | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Before, local uncompressed HTTP | 73 |100|100|7527ms|0|30ms|
| After initial changes, local uncompressed HTTP |76|100|100|6579ms|0|37ms|
| Before baseline artifact, local gzip HTTP |93|100|100|3190ms|0|24ms|
| After initial changes, local gzip HTTP |92|100|100|3321ms|0|16ms|

Do **not** compare uncompressed73 with compressed92 as a code improvement: the server transfer configuration changed. The compressed pair shows no proven homepage performance gain (one-point variation is within normal lab noise). Real improvements established independently: hero priority hint now passes, proper card sizes and reduced listing JS. Local gzip is closer to CDN compression, not identical to Cloudflare Brotli/cache/HTTP2/real network behavior. It is opt-in QA-server behavior, not a change to production infrastructure.

Initial compressed service runs: washer93/SEO100/accessibility97, LCP3151ms, CLS0,TBT41ms; dishwasher93/SEO100/accessibility97,LCP3251ms,CLS0,TBT37ms. These overlapped a SEO-only audit workload and are indicative, not uncontended benchmarks. Accessibility identified a pre-existing device-select placeholder contrast4.34:1; changed #697b8e to #586c80 without altering form fields/layout. Final isolated runs are recorded below.

| Final isolated gzip run | Performance | SEO | Accessibility | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home |92|100|100|3316ms|0|14ms|
| Washer service |94|100|100|3095ms|0|30ms|
| Dishwasher service |93|100|100|3168ms|0|16ms|

Final runs executed sequentially after all builds and other Lighthouse jobs completed. The local compressed performance90target is met; LCP2.5s target is not. Field performance remains unknown.

`npm run audit:lighthouse:seo`: mobile+desktop for homepage, both services, contact and about — **all10scores100**. Does not audit privacy/404 as commercial indexable targets.

### Reproduction

```sh
npm run build
STATIC_PREVIEW_COMPRESSION=gzip STATIC_PREVIEW_PORT=3003 npm run preview:static
# another terminal; do not run competing Lighthouse jobs for performance comparison
npm exec --yes --package=lighthouse@13.6.0 -- lighthouse http://127.0.0.1:3003/ --only-categories=performance,seo,accessibility --chrome-flags='--headless --no-first-run' --output=json --output-path=qa/home-mobile.json --quiet
```

For a fair saved-baseline comparison, serve its marked out.previous-N directory using STATIC_PREVIEW_DIR and the same compression/port settings. Never compare different transfer/CPU conditions as if they were code-only changes. Default QA compression remains none for historical compatibility.

## Payload change

Blog initial scripts:826,361→783,900bytes raw;258,978→246,633bytes gzip (about4.8% compressed reduction). Blog HTML increases43,586→51,411bytes because server passes card summaries as RSC props; full article bodies are not included in listing client JS. Counts exclude dynamically loaded translation dictionaries and can vary with build hashes. No claim that unused Resend removal alone reduced frontend JS: it was not imported there.

## Residual / external checks

- Field CrUX/GSC p75 LCP, INP and CLS unavailable. Lab LCP remains above2.5s; no “CWV passed” claim. Performance≥90 achieved in compressed local runs, not guaranteed on production/devices. TBT is not INP.
- Six exact GSC excluded URLs, Cloudflare rule logs, Google-selected canonicals, GBP, real analytics data and actual mail delivery require owner access.
- `npm audit --omit=dev`:0known vulnerabilities. Full audit:8existing development-tool warnings (7moderate,1critical; cross-spawn Windows batch/argument injection and typescript-eslint/minimatch dependency chain). No forced dependency upgrades or broad security changes made in this SEO delivery; schedule a narrow maintenance update and rerun all checks. Static Pages has no Node server runtime, but CI/dev tooling still matters.
- External Schema.org/Google Rich Results validation, live Cloudflare headers/redirect changes and physical-device testing are manual, not claimed passed by unit tests.

## Final verification record

Final code verification: lint PASS; typecheck PASS; **33test files /207tests PASS**; build:server PASS; seo:audit PASS (production, preview and restored production builds); exported HTML/assets/schema graph PASS. Local HTTP check passed after the initial build; final source layout/routes unchanged except the verified placeholder colour. Final Lighthouse results above and all10SEO-only scores100 recorded. git diff --check PASS before staging; check:repo rerun on the complete staged change set before commit. Remote CI/review status belongs to the draft PR, not a claim of production deployment. No release is authorized by these checks.
