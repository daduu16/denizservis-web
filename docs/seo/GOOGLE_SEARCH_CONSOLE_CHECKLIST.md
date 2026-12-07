# Search Console — six exclusions, evidence first

Owner-supplied baseline: 12 clicks / 86 impressions / 14% CTR / average position8.7 in the last28days; 21 sitemap URLs,20 indexed and6 excluded. Date range, property filters and exact affected URLs were not supplied. Counts can refer to different populations. **No six URLs have been guessed and no exclusion has been claimed resolved.**

## Collect once

1. Open verified domain property denizservis.az, not an old www-only property.
2. Indexing → Pages: open each exclusion group, export example URLs with last crawl/time and source; keep private exports outside Git.
3. For each exact URL use URL Inspection: record indexed result, last crawl, user-declared/Google-selected canonical, crawl allowed, fetch result, indexing allowed, discovery/sitemap source.
4. Run **Test live URL** separately. Live success does not mean the indexed report has refreshed. Save screenshot/export date and any Cloudflare Ray ID from the failed fetch.

| Group / supplied count | Checks and correct decision |
| --- | --- |
| noindex /1 | If privacy or preview, intentional: preserve. If public prod, compare HTML robots + X-Robots-Tag + actual branch build/cache. Repository export now tests every public page. Do not remove all noindex indiscriminately. |
| 404 /1 | Determine whether stale, mistyped or formerly real. Fix internal source link, restore genuinely useful removed content or301 only to an equivalent replacement. Keep unknown paths404; never redirect every error to homepage. |
| Crawled, currently not indexed /2 | Compare exact URL canonical, unique visible content, duplication and service relevance. Check incoming HTML links, article-source quality and sitemap. Improve existing content with genuine model/service evidence before requesting review. |
| Discovered, currently not indexed /1 | Ensure canonical200 in sitemap and ordinary HTML link graph, assets accessible, no challenge, meaningful useful content. Do not generate hundreds of URLs or automated indexing requests. |
| 403 /1 | Match exact path/time with Cloudflare Security Events and verified bot identity. Follow scoped security checklist; root200 alone cannot rule out a path/IP-specific block. |

## Sitemap and validation

1. Sitemaps → submit only `https://denizservis.az/sitemap.xml` (or sitemap.xml under the verified property). Fetch actual XML200, no challenge/redirect HTML and correct content type first.
2. Expect21 public canonical URLs until real new content is published. Preview sitemap is deliberately empty; do not submit a pages.dev sitemap.
3. Inspect homepage, both services and at least one example from each exclusion group. After genuine fixes request indexing sparingly; use Validate Fix when the relevant report offers it.
4. Review after recrawl (not a fixed guaranteed number of hours). Record “pending”, not “fixed”, while Google's report remains stale.
5. If noindex remains intentionally excluded, document it as correct behavior instead of targeting zero excluded URLs.

## Tracking sheet fields

URL | issue | evidence date | last Google crawl | live status | robots/header | declared canonical | Google canonical | sitemap/incoming link | Cloudflare rule/Ray | action | owner | next review | outcome.

Weekly Performance export: 28-day and prior comparable period, country Azerbaijan, device, query, page, clicks, impressions, CTR, position. Separate branded vs non-branded and the two service clusters; compare conversions/enquiries. Average position alone is not business success. Requesting indexing or adding a sitemap never guarantees acceptance or ranking.
