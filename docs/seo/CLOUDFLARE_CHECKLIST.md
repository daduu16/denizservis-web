# Cloudflare Free — owner actions

Checked against official docs 2026-12-04. No dashboard changes made. UI labels can vary; do not upgrade or disable security globally. Earlier diagnostic requests returned real HTML/200 for Googlebot/OAI-labelled user agents, but this does not prove access from verified crawler IPs. A 404 count is **not** a block count; bots requesting nonexistent /.cursor/mcp.json do not justify creating that resource or redirecting all missing URLs.

## A. Establish the actual 403 cause

1. In GSC Page indexing → Blocked due to access forbidden, export the exact URL and last crawl time.
2. Cloudflare → denizservis.az → Security → Analytics / Events: filter that path, time, status/action; record Ray ID, rule ID/source and verified-bot classification if available. Free retention/sampling may limit evidence; record that limitation.
3. Compare URL Inspection Live Test and direct browser fetch. A spoofed Googlebot UA alone is not validation. Preserve path/query for diagnosis, do not log form values publicly.
4. If a custom WAF/rate rule is responsible, narrow THAT rule on the public site to avoid challenging Cloudflare-verified search crawlers. Use supported `cf.client.bot` / available verified-bot fields in the rule builder, not `User-Agent contains Googlebot`. Retain protection for other traffic and sensitive routes; skip only the confirmed offending rule/product where supported.
5. Free Bot Fight Mode is not skippable using WAF Skip/Page Rules. Do not claim an Enterprise bot-score exception works on Free. If logs identify a BFM false positive and no supported scoped exception is available, report the limitation, collect evidence and obtain owner direction; do not silently disable site-wide protection.

## B. AI search discovery policy (Free)

1. Security → Settings → filter **Bot traffic** → **AI Crawler and Agent access policies** (older UI may link from AI Crawl Control / Preferences).
2. Set **Search → Allow (do not block)** if the owner's goal is AI search discovery. Agent and Training are separate choices; do not change Training permissions merely to enable search.
3. Save only the intended policy. Check AI Crawl Control metrics/events for allowed, blocked/challenged and unsuccessful responses separately.
4. With **Bot Preference Sync** enabled, fetch the final public robots.txt and compare it with the repository. Check injected per-bot directives, not only the source file. Ensure public search resources remain allowed.
5. Re-run GSC Live Test and monitor actual verified crawler requests. No paid “Markdown for Agents” needed for ordinary HTML discovery. No user-agent-only bypass, cloaking or special hidden AI instructions.

## C. Canonical redirect — consolidate two hops safely

Observed baseline: http://www.denizservis.az → https://www.denizservis.az → https://denizservis.az. Apex HTTP already redirects permanently; no loop observed. Dashboard rules, not Pages `_redirects`, own host-level canonicalization.

1. Export/screenshoot current Rules → Redirect Rules/Bulk Redirects and SSL “Always Use HTTPS” state before changes.
2. In Redirect Rules create one scoped permanent redirect for noncanonical scheme/host:

```txt
(http.host in {"denizservis.az" "www.denizservis.az"}
 and (http.request.scheme eq "http" or http.host eq "www.denizservis.az"))
```

3. Dynamic target: `concat("https://denizservis.az", http.request.uri.path)`, status **301**, **Preserve query string = on**. Scope excludes all preview/pages.dev hosts. Put before conflicting host redirect rules. Inspect existing HTTPS redirect ordering to ensure HTTP www does not redirect first to HTTPS www; do not remove working TLS protection without confirming equivalent redirect coverage.
4. If dynamic editor fields differ, use the supported Free single-redirect template for www → apex and HTTP → HTTPS with preserve-path/query enabled; inspect actual results. Do not paste an unsupported domain rule into `_redirects`.
5. Check all four variants for `/`, `/elaqe`, a real blog path and `?utm_source=qa`. Target canonical should be one hop/301 then200; HTTPS apex should remain200 with no self-redirect. Queries must survive. Fragments are browser-side and not received by Cloudflare.
6. Check `/elaqe.html` and trailing slash normalization on Pages; canonical clean URL stays `/elaqe`. Do not add a broad SPA rewrite to index.html: nonexistent paths must remain404.
7. Roll back only this new rule if any loop/wrong-path/query-loss occurs; re-check existing working rules. No such redirect rule was deployed by this task.

## D. Deployment / DNS / SSL

- Pages production branch prod, build `npm run build`, output out. Dev is preview/noindex; do not set dev as production.
- Production public env production; preview public env preview. Existing branch check remains defense-in-depth.
- Keep DNS/Email Routing/MX untouched. Verify apex/www DNS using two resolvers and trusted TLS chain; renew certificate before expiry, not by disabling SSL validation.
- Check XML200 + Content-Type application/xml; charset=utf-8; HTML200, true404, hashed JS/CSS200. `_headers` has narrow immutable cache, preview noindex and sitemap type. Avoid stale HTML “Cache Everything” rules.

Official sources: [Free bot features](https://developers.cloudflare.com/bots/plans/free/), [AI access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/), [verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/), [BFM limitations](https://developers.cloudflare.com/bots/troubleshooting/false-positives/), [Pages redirect limitations](https://developers.cloudflare.com/pages/configuration/redirects/). Consult current docs before applying; this checklist is not proof that an unseen account setting is wrong.
