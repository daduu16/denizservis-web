# Content strategy and editorial gates

Audit 2026-12-04: all 15 published article records inspected; all existing URLs retained. Ten dishwasher guides (three brand-code guides, general codes, drainage, cleaning, drying, filling, residue and leak), five washer guides (vibration, odour, drainage, pricing, booking preparation). Full content is server-rendered. Listing pagination is interactive, while ordinary article links provide a crawlable route to every post; export audit enforces homepage reachability.

## Improve before expanding

- Existing brand guides cite Bosch/Samsung/LG primary support sources and distinguish model/region differences. Review against the exact model manual before any new code claim.
- Existing troubleshooting pages separate safe observations from electrical/internal work. Do not advise unqualified users to open pumps, bypass interlocks or test live voltage.
- Existing pricing article is cost-factor guidance, not a tariff. Diagnosis, travel, labour and parts must be clarified before work; do not invent a minimum AZN amount.
- Existing articles do not have reliable historical publication/reviewer records. No invented datePublished, reviewer credentials or false Article attribution added. Obtain editorial records, then add true dates and genuine authors/reviewers in visible UI and schema together.
- Covers labelled “konseptual/redaksiya” in image descriptions are not authentic case evidence. Obtain permission for real work photos; remove personal addresses/faces/serials as necessary.
- Broad code overview should introduce code identification and link to brand guides; keep its intent distinct from complete brand tables.

## Clusters and links

Washer service → drainage/vibration/odour/pricing → appropriate service CTA. Dishwasher service → brand-code guides and drainage → troubleshooting peers → service CTA. Both services expose contextual reading links. Keep relevant articles in a crawlable ring so posts beyond the first three listing items remain discoverable without button clicks. New articles must enter this graph and sitemap automatically, with no orphan pages.

## Prioritized backlog (editorial relevance, NOT measured volume)

| Priority | Candidate | Existing overlap / publication gate |
| --- | --- | --- |
| P1 | Dishwasher repair pricing | No dedicated article; use real anonymized cost components and owner-approved examples, link to existing service price section |
| P1 | Washer does not fill / does not spin | New distinct intents; collect real symptom questions and official safety/manual references |
| P1 | Dishwasher not heating / will not start | Distinct from drying; explain symptoms without assuming failed heater/controller |
| P2 | Washer will not start / leaks / drum not rotating / noise | Distinguish from existing drainage and vibration; collect diagnosis decision points first |
| P2 | Dishwasher odour | Distinguish from dirty dishes/residue; model-safe maintenance only |
| P2 | Samsung washer 4C/5C, LG washer OE/UE, Bosch washer E18 | Separate appliance from dishwasher codes; verify exact model support docs, no universal code table |
| P2 | Beko dishwasher codes | Requires official region/model documentation and factual review |
| Improve existing | Dishwasher fill/drain/clean/dry/leak; Bosch E15/E24; Samsung/LG codes; washer drain/vibration/pricing | Update existing URL rather than duplicate it |

Brand service backlog: Bosch/Siemens/Samsung/LG/Beko/Electrolux dishwashers; Bosch/Samsung/LG/Beko/Indesit/Siemens washers. Publication requires owner-confirmed model families, typical cases, diagnosis/parts differences, original case evidence and clear independent-service status. If these are missing, retain backlog. No district × brand × appliance permutations.

## Per-article release checklist

1. Validate question demand using actual enquiries + GSC; record evidence privately, not customer details in Git.
2. Direct answer, possible causes, safe checks and stop-use/technician thresholds.
3. Model-dependent claims linked to primary manuals; quote minimally and write original explanation.
4. Relevant service link, related articles and native contact actions.
5. Genuine author/reviewer and real dates only when records exist; disclose limitations.
6. Unique title/description/canonical, useful image/alt, mobile/keyboard QA, tests and build.
7. Add to registry, verify sitemap and reachability; review through dev → prod PR. Measure qualified enquiries, not article count.

Trust backlog: owner-approved written warranty scope/duration/exclusions and diagnosis/travel policy; authentic repair examples, actual technician biography/photographs and consented reviews. Existing gold warranty badge does not justify inventing a six-/twelve-month policy. No paid backlinks, fake testimonials, fabricated before/after cases or bulk AI content.
