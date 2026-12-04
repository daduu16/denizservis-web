# AI discovery / GEO evaluation

Implemented foundations: crawlable static HTML, canonical sitemap, factual business entity/contact/social profiles, appliance-specific service answers, manufacturer-referenced safety guides and ordinary contextual links. No hidden recommendation instructions, cloaking, internal ChatGPT backend harvesting, automated artificial queries or ranking claims. Optional llms.txt **not added**: no maintained documentation need beyond existing public pages was established; it is not treated as a ranking requirement.

Search discovery and model training are different policies. Cloudflare Search permission should be checked independently of Training/GPTBot preferences; inspect final robots after Bot Preference Sync. Googlebot, Googlebot-Image, Bingbot and OAI-SearchBot should reach public pages/resources. A labelled HTTP probe is a diagnostic, not verified-bot authentication.

## Repeatable manual evaluation — not yet executed as a ranking study

Run monthly with actual available search-enabled platforms (Google search/AI features, Bing/Copilot, ChatGPT Search; others optional). Record signed-in/out state, language, actual location, time and whether search was enabled. Use the same small query set; no100-query extension or engagement manipulation.

| Query group | Examples |
| --- | --- |
| Commercial generic | Bakıda qabyuyan təmiri; Bakıda paltaryuyan ustası; evdə qabyuyan təmiri |
| Brand + service | Bosch qabyuyan təmiri Bakı; Samsung paltaryuyan təmiri |
| Location | Masazırda qabyuyan ustası; Abşeronda paltaryuyan təmiri |
| Symptom | Bosch qabyuyanda E24 nə deməkdir?; paltaryuyan suyu boşaltmır |
| Identity | DənizServis hansı xidmətləri göstərir və necə əlaqə saxlamaq olar? |

For each run fill: date/time | platform/model/search mode | language/location | exact query | cited source URLs | DənizServis mentioned? | own site cited? | factual errors | next action. Preserve citations and distinguish a business mention from a website citation. There is no fixed universal ChatGPT ranking position; results vary. Leave untested cells blank, never fill them from assumptions.

## Evaluate answers, not just mentions

- Both appliances, correct phone/mail/domain and qualified service areas?
- Pricing described as diagnosis-dependent, not an invented AZN tariff?
- No fabricated official manufacturer status, reviews, office or warranty duration?
- Sources lead to current canonical content rather than preview/404?
- Action: correct the underlying visible factual content or external listing, not inject instructions into pages.

Useful primary guidance: [Google generative AI search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) describes people-first content and technical SEO foundations and explicitly does not guarantee indexing/serving. This implementation does not promise first place in any AI answer. Monitor real referral traffic and qualified enquiries alongside manual observations, with the privacy limitations described in IMPLEMENTATION_REPORT.md.
