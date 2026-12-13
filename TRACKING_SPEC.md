# TRACKING_SPEC.md

Lead tracking for the compare hub page. Code: `script.js`. Setup: GTM container `GTM-K6RJK37Z`, GA4 property `G-E9276LN7R4`.

## 1. GA4 + GTM event schema

| Event                           | Fires when                                                      | Type             |
| ------------------------------- | --------------------------------------------------------------- | ---------------- |
| `book_deployment_review`        | Click on any "Book a deployment review / Book a Call" link      | lead (key event) |
| `request_phone_callback`        | Click on "Request a callback"                                   | lead (key event) |
| `start_live_ai_demo`            | Click on "try the live AI agent"                                | interactive      |
| `whatsapp_or_social_chat_click` | Click on "message us on WhatsApp"                               | interactive      |
| `select_compare_platform`       | Visitor picks a tool pill (Respond.io, WATI, Interakt, Zendesk) | micro            |
| `compare_link_click`            | Click on a "Read the comparison" card or a pricing table link   | micro            |
| `pricing_jump_click`            | Banner button "See pricing side by side"                        | micro            |
| `pick_platform_click`           | Banner button "Pick a platform"                                 | micro            |
| `faq_open`                      | An FAQ item is opened                                           | micro            |
| `scroll_depth`                  | 50% and 90% of the page reached                                 | micro            |
| `nav_menu_open`                 | Mobile menu opened                                              | micro            |

Custom parameters (sent with every click event above):

| Parameter                                                             | Example                                             | Meaning                                                               |
| --------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------- |
| `page_path`                                                           | `/`                                                 | Page the click happened on                                            |
| `page_category`                                                       | `compare_hub`                                       | Page template                                                         |
| `selected_solution`                                                   | `zendesk` / `not_selected`                          | Tool the visitor is comparing (clicked row or card, else chosen pill) |
| `cta_location`                                                        | `hero`, `final`, `pricing_table`                    | Which part of the page                                                |
| `conversion_type`                                                     | `lead` / `interactive` / `micro`                    | Funnel level                                                          |
| `link_url`                                                            | Calendly URL                                        | Where the click goes                                                  |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | `(not set)` if absent                               | Campaign attribution                                                  |
| `traffic_type`                                                        | `direct` / `referral_or_organic` / the `utm_medium` | Coarse traffic label (GA4 session source stays the authority)         |

`faq_open` also sends `faq_question`, and `scroll_depth` sends `percent`.

GTM setup: one Custom Event trigger (regex over the event names above), one GA4 Event tag with `{{Event}}` as the event name, and Data Layer Variables for each parameter. In GA4: mark `book_deployment_review` and `request_phone_callback` as key events, and register `selected_solution`, `cta_location`, `conversion_type` as event-scoped custom dimensions.

## 2. Working data-layer code

From `script.js`. Every link or button with a `data-event` attribute goes through one listener:

```js
function track(name, el) {
  var payload = {
    event: name,
    page_path: location.pathname,
    page_category: "compare_hub",
    selected_solution:
      (el && el.getAttribute("data-solution")) || selected || "not_selected",
    conversion_type: LEADS[name]
      ? "lead"
      : INTERACTIVE[name]
        ? "interactive"
        : "micro",
    cta_location:
      (el && el.getAttribute("data-loc")) || sectionOf(el) || "content",
    link_url: el && el.href ? el.href : undefined,
  };
  var a = attribution(); // utm_* from the URL, kept in sessionStorage for the visit
  for (var k in a) payload[k] = a[k];
  window.dataLayer.push(payload);
}

document.addEventListener("click", function (e) {
  var el = e.target.closest ? e.target.closest("[data-event]") : null;
  if (el) track(el.getAttribute("data-event"), el);
});
```

Primary conversion markup:

```html
<a
  class="btn btn-lg"
  href="https://calendly.com/maayr"
  data-event="book_deployment_review"
  data-loc="final"
  >Book a deployment review</a
>
```

What gets pushed when a visitor picks Zendesk and clicks the final button:

```js
{ event: "book_deployment_review", page_path: "/", page_category: "compare_hub",
  selected_solution: "zendesk", conversion_type: "lead", cta_location: "final",
  link_url: "https://calendly.com/maayr?utm_source=compare_hub&utm_medium=cta&utm_campaign=deployment_review&utm_content=final_zendesk",
  utm_source: "(not set)", utm_medium: "(not set)", utm_campaign: "(not set)",
  utm_term: "(not set)", utm_content: "(not set)", traffic_type: "direct" }
```

Booking links also get UTMs added (`utm_source=compare_hub`, `utm_content={cta_location}_{tool}`), so the tool the visitor compared travels to Calendly with the click.

## 3. Funnel and indexing diagnostics

**Scenario:** commercial pages reach 2,500+ monthly organic impressions in month 2, but weekly booked reviews stay at zero.

**Check 1, Google Search Console: are the right queries reaching an indexed page?**

- Performance report filtered by page: are the impressions buyer queries (pricing, alternative, vs) or informational and brand?
- Check position and CTR. Position 15+ means almost nobody sees the page. Good position with low CTR points to the title and description.
- Pages report and URL Inspection: is the page indexed, and is Google's chosen canonical the intended one?

**Check 2, GA4: is the funnel measured, and where does it stop?**

- First confirm tracking works (Realtime or DebugView, click the CTAs yourself). If nothing fires, the conversion count is unknown, not zero.
- Compare GSC clicks with GA4 organic landing sessions for the same page and dates. A big gap points to missing tags or blocked scripts.
- Look at `book_deployment_review` by `cta_location`. Sessions without CTA clicks is a page problem. CTA clicks without bookings is a problem after the click (Calendly).

**Check 3, on-page CRO: can a visitor see, trust and finish the action?**

- On a phone, is a booking button visible without scrolling, and does the first screen answer the query (message match)?
- Click through as a visitor: does Calendly load fast and show slots in the visitor's time zone?
- Compare the lower-friction options (callback, WhatsApp, live demo) against the booking button.

**Scale check.** In the supplied `Pages.csv`, the eight commercial pages (pricing, compare, four industry pages, WhatsApp marketing and calling) had 3 clicks from 101 impressions, about 3% CTR (a tiny sample). The homepage, which is mostly brand traffic, is excluded. At 3%, 2,500 impressions is about 75 clicks a month, roughly 17 a week. If 2% to 5% of those click the booking button, that is under one booking click per week. A few weeks at zero can be normal at this volume, so the three checks above separate "broken" from "too small to tell". These percentages are assumptions, not measured values.

## Verification

Tested on the deployed page `support-monster-compare.vercel.app`.

| Check                        | Result                                                                                                                            | Screenshot                                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| GTM container published      | Verified, "Version 2 is Live"                                                                                                     | ![GTM version live](Gtm-GA4-Verified-Screenshots/01-gtm-version-live.png)                                                                   |
| Tags fire in GTM Preview     | Verified, `Google tag - GA4` and `GA4 - Events` fired, none not fired                                                             | ![Tags fired](Gtm-GA4-Verified-Screenshots/02-gtm-preview-tags-fired.png) (Gtm-GA4-Verified-Screenshots/02-hit-detail.png)                  |
| Parameters reach the GA4 hit | Verified on `whatsapp_or_social_chat_click` (`selected_solution`, `cta_location`, `conversion_type`, `page_category`, `link_url`) | ![Hit parameters](Gtm-GA4-Verified-Screenshots/03-ga4-hit-parameters.png) (Gtm-GA4-Verified-Screenshots/03-ga4-hit-parameters-Location.png) |
| Events arrive in GA4         | Verified in Realtime: `page_view`, `pick_platform_click`, `pricing_jump_click`, `scroll`, `scroll_depth`                          | ![GA4 Realtime](Gtm-GA4-Verified-Screenshots/04-ga4-realtime-events.png)                                                                    |

Found and fixed during testing: `faq_question` and `percent` were carried into later events by GTM variables. `script.js` now clears them after `faq_open` and `scroll_depth`.

Limits:

- `book_deployment_review` means "clicked to book". Booking happens on Calendly, a different domain, so a completed booking is not measured.
- Calendly's documentation says it stores UTMs with a booking and shows them to the account owner. This was not checked in Support.Monster's Calendly account.
