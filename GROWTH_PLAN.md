# GROWTH_PLAN.md

90-day organic and programmatic SEO plan for support.monster.
Goal: more qualified visitors who book a deployment review, request a callback or try the live AI agent.

## 1. Search Console and live site diagnosis

Data: Search Console, last 28 days. The whole site had 120 impressions and 28 clicks. These numbers are very small, so I treat them as direction, not proof. Page figures come from Pages.csv, where each page is counted separately.

### What stood out in the CSV files
- **The homepage gets most clicks:** 25 of the 29 page clicks, 49% CTR, position 1.9. Mostly brand search ("support monster").
- **Commercial pages are seen but not clicked.** Eight pages (pricing, compare, four industry pages, WhatsApp marketing, WhatsApp calling) had 3 clicks from 101 impressions, about 3% CTR.
- **Comparison pages rank low:** /vs-respond-io at position 17, /vs-interakt at 22, /vs-wati at 31.4. /compare is at 3.12.
- **Buyers search for pricing and we are hard to find:** "respond io pricing" at position 82, "wati pricing" at 55.
- **Mobile CTR is lower than desktop:** 16.67% vs 32.08%. Most clicks come from Pakistan (22 of 28).

### What I saw on support.monster
- **Pricing sits low on the /vs- pages**, after a long feature table. This may be one reason they do not rank for pricing searches. It is a guess: the sample is too small to prove it.
- **The four /vs- pages use one template** with mostly the same wording. This is a duplicate-content risk.
- **Integrations (Salesforce, Zendesk, HubSpot and others) only appear in one homepage section.** There are no integration pages.
- **/financial-services** has a generic meta description, numbers without a source (10x, 3x, 40%) and one booking button.
- **/retail** shows numbers without a source too (84% faster responses, 18x more appointments, 60% more repeat business). Its title says "AI customer support for retail and e-commerce" and does not contain the word WhatsApp. It already has a FAQ with direct answers.
- **/whatsapp-calling is strong:** it has a direct definition ("What is the WhatsApp Business Calling API?") and a FAQ. Small issues: the title is long (about 70 characters) and its share image path is relative (`uploads/Broadcast.png`).
- **Pages I opened:** the homepage, /financial-services, /retail and /whatsapp-calling (text only), plus screenshots of /compare, /pricing and the four /vs- pages. I have not opened /travel, /healthcare, /whatsapp-marketing or /whatsapp-chatbot. Some copies I fetched may not be the latest.
- **Booking goes to Calendly**, a different domain, so a finished booking cannot be measured from the site.
- **No GTM or GA4 found** on /compare or the homepage (browser console check). Search Console only shows Google results. It cannot show which button was clicked, so click data needs GA4.

### Why I built the compare hub
Buyers who search "pricing" or "vs" are close to a decision, and /compare already ranks at 3.12. It had no pricing and one booking button. I kept the design and made small changes: breadcrumb, one pricing table for all four competitors with links to each page, clearer hero buttons, an optional tool picker, callback, live demo and WhatsApp options, and GTM and GA4 tracking (see TRACKING_SPEC.md).

### What I left alone on purpose
- **Homepage:** already performs.
- **/privacy and /terms:** legal pages, not lead pages.
- **Brand queries** ("support monster", "how to book a demo"): already at position 1.
- **"how to delete bykea account":** not a buyer.

## 2. 90-day page roadmap

**Step 0: connect GTM and GA4 on support.monster first.** Without it we only see Google data. With it we see button clicks and which tool the visitor is comparing (events are in TRACKING_SPEC.md). Everything below is measured with it.

**Then improve one page at a time, in small steps, the same way as the compare hub:**
- breadcrumb
- a clear top section with one or two buttons (for example "See pricing")
- pricing or a short table near the top, where buyers look for it
- questions with direct answers
- title, description and H1 that match what buyers search
- tracked buttons

After each page, wait 2 to 4 weeks and compare GA4 clicks and Search Console CTR before moving on. Baseline for the eight commercial pages: 3 clicks from 101 impressions, about 3% CTR.

| Days | Work |
|---|---|
| 1 to 30 | Step 0. Then /vs-respond-io, /vs-wati and /vs-interakt (pricing higher), /pricing, and the industry pages /financial-services, /retail, /travel, /healthcare. |
| 31 to 60 | Read GA4 and Search Console results and keep what worked. Then /whatsapp-marketing and /whatsapp-calling. Check canonical, title, description and schema on all commercial pages, and fix duplicate content on the /vs- pages. |
| 61 to 90 | Integration pages (CRM and helpdesk), after we discuss the details with the team. |

### 10 buyer queries
Ranked by how close the buyer is to a decision. The "Evidence" column shows what the CSV files say. Where the query itself was not in the CSV, it is my judgment, and I only show the page numbers from Pages.csv. I have no search volume data.

| # | Query | URL | Evidence (CSV) | Action |
|---|---|---|---|---|
| 1 | respond io pricing | /vs-respond-io | Query seen, position 82. Page at position 17 | Move pricing up. "Pricing" in title and H1 |
| 2 | wati pricing | /vs-wati | Query seen, position 55. Page at position 31.4 | Same |
| 3 | compare [tool] and respond.io | /compare | Query pattern seen ("compare conciergr and respond.io", position 11). Page at 3.12 | Done: pricing table and links to each page |
| 4 | interakt pricing | /vs-interakt | My judgment, same pattern as #1 and #2. Page at position 22 | Same as #1 |
| 5 | whatsapp ai customer support pricing | /pricing | My judgment. Page: 17 impressions, position 4.71, 1 click | Match title and description to the query |
| 6 | zendesk whatsapp ai | /vs-zendesk | My judgment. Page: 2 impressions, position 2 | Answer "can I keep Zendesk?" at the top |
| 7 | whatsapp ai customer support for banks | /financial-services | My judgment. Page: 18 impressions, position 7.11, 1 click | New description. Source or remove the numbers. Add a second booking button |
| 8 | whatsapp customer support for retail | /retail | My judgment. Page: 15 impressions, position 4.8, 0 clicks | Put "WhatsApp" in the title and H1. Source or remove the numbers |
| 9 | whatsapp business calling for support | /whatsapp-calling | My judgment. Page: 8 impressions, position 5.38, 0 clicks | Content is already strong. Shorten the title, fix the share image path |
| 10 | whatsapp ai crm integration | /integrations (new) | My judgment. CRMs are only listed in one homepage section | Build in days 61 to 90 |

Also seen in the CSV: "monster whatsapp" had 10 impressions, 0 clicks, position 6.9. The CSV does not say which page it was, so I would check it in Search Console (Performance, filter by query, then the Pages tab). /healthcare, /travel and /whatsapp-marketing are next. I have not opened them yet, so I would check them first.

## 3. Programmatic SEO blueprint

**Engine:** one template, many pages. It already runs today as the four `/vs-{competitor}` pages. The planned next engine is `/integrations/{platform}`.

### Check and fix now (no new details needed)
On all /vs- pages and the other commercial pages, check:
- canonical (each page points to its own URL)
- title and meta description (each one is different and matches the page)
- schema (matches the visible text)

If the /vs- pages are copies of each other (same wording, only the competitor name changes), rewrite them so each page has its own content.

### Integration pages (days 61 to 90, after we discuss the details)
- **URLs:** hub `/integrations`, pages `/integrations/zendesk`, `/integrations/salesforce`, `/integrations/hubspot` and so on.
- **Links:** the hub lists every page. Each page links back to the hub, to its /vs- page if there is one, to /pricing and to the booking button.

**Data every page needs, so pages are not copies:** connection method, what the AI can read, what the AI can do, 2 or 3 use cases, 3 or more FAQs about that platform, and a last reviewed date.

**Rules**
- A page goes live only when these are filled. Otherwise it stays unpublished and out of the sitemap.
- Each page has its own canonical and its own title (`WhatsApp AI for {Platform} | Support.Monster`), with BreadcrumbList and FAQPage schema that match the visible text.
- The sitemap lists live pages only. Change `lastmod` only when the content really changed.
- Review each page every 90 days and update "Last reviewed".
- Start with one pilot page (Zendesk). Scale only after it is indexed.

## 4. AEO and E-E-A-T: 3 upgrades in days 1 to 60

1. **FAQs that answer first.** The industry and calling pages already have FAQs with direct answers. Check that every commercial page (/vs- pages, /pricing, industry and product pages) has FAQPage schema that matches the visible text, and that each answer starts with the direct answer. Add a FAQ where one is missing.
2. **A short definition and a dated table at the top of each /vs- page.** One sentence on what Support.Monster is and what the competitor is, then a pricing table with a "last reviewed" date and source links. Answer engines can quote short facts and tables.
3. **Trust signals.** Show "last reviewed" and who reviewed the page on commercial pages, and show Meta Business Partner status. Replace numbers that have no source (10x, 3x, 40%) with numbers that do.

**Check:** every 2 weeks, ask ChatGPT, Perplexity and Gemini the same 10 buyer questions and note whether Support.Monster is mentioned. This is a manual check, not a tool.
