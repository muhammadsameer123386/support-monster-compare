(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  // GTM: set your container ID. While it is still the placeholder, nothing is loaded.
  var GTM_ID = "GTM-XXXXXXX";
  if (/^GTM-[A-Z0-9]{4,}$/.test(GTM_ID) && GTM_ID !== "GTM-XXXXXXX") {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(g);
  }
  var LEADS = { book_deployment_review: 1, request_phone_callback: 1 };
  var INTERACTIVE = { start_live_ai_demo: 1, whatsapp_or_social_chat_click: 1 };
  var KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];

  function attribution() {
    var out = {},
      q = new URLSearchParams(location.search),
      saved = {};
    try {
      saved = JSON.parse(sessionStorage.getItem("sm_attr") || "{}");
    } catch (e) {}
    KEYS.forEach(function (k) {
      if (q.get(k)) saved[k] = q.get(k);
    });
    try {
      sessionStorage.setItem("sm_attr", JSON.stringify(saved));
    } catch (e) {}
    KEYS.forEach(function (k) {
      out[k] = saved[k] || "(not set)";
    });
    out.traffic_type = saved.utm_medium
      ? saved.utm_medium
      : document.referrer
        ? "referral_or_organic"
        : "direct";
    return out;
  }

  var selected = "";

  function track(name, el) {
    var solution =
      (el && el.getAttribute("data-solution")) || selected || "not_selected";
    var payload = {
      event: name,
      page_path: location.pathname,
      page_category: "compare_hub",
      selected_solution: solution,
      conversion_type: LEADS[name]
        ? "lead"
        : INTERACTIVE[name]
          ? "interactive"
          : "micro",
      cta_location: (el && el.getAttribute("data-loc")) || "content",
      link_url: el && el.href ? el.href : undefined,
    };
    var a = attribution();
    for (var k in a) payload[k] = a[k];
    window.dataLayer.push(payload);
  }

  // Calendly is a different domain, so these UTMs travel with the booking link only.
  // They do not change GA4 session attribution on this site.
  function updateBookLinks() {
    document
      .querySelectorAll('a[data-event="book_deployment_review"]')
      .forEach(function (a) {
        if (!a.getAttribute("data-base")) a.setAttribute("data-base", a.href);
        var u = new URL(a.getAttribute("data-base"));
        var loc = a.getAttribute("data-loc") || "page";
        u.searchParams.set("utm_source", "compare_hub");
        u.searchParams.set("utm_medium", "cta");
        u.searchParams.set("utm_campaign", "deployment_review");
        u.searchParams.set(
          "utm_content",
          loc + "_" + (selected || "no_platform"),
        );
        a.href = u.toString();
      });
  }
  updateBookLinks();

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-event]") : null;
    if (el) track(el.getAttribute("data-event"), el);
  });

  document.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      var on = c.getAttribute("aria-pressed") !== "true";
      document.querySelectorAll(".chip").forEach(function (o) {
        o.setAttribute("aria-pressed", "false");
      });
      c.setAttribute("aria-pressed", on ? "true" : "false");
      selected = on ? c.getAttribute("data-platform") : "";
      updateBookLinks();
      if (on) track("select_compare_platform", c);
    });
  });

  document.querySelectorAll(".faq details").forEach(function (d) {
    d.querySelector("summary").addEventListener("click", function () {
      // click happens before the toggle: a closed item is about to open
      if (!d.open) {
        window.dataLayer.push({
          event: "faq_open",
          page_path: location.pathname,
          page_category: "compare_hub",
          faq_question: d.querySelector("summary").textContent.trim(),
        });
        window.dataLayer.push({ faq_question: undefined }); // clear, so it does not leak into later events
      }
    });
  });

  var fired = {};
  window.addEventListener(
    "scroll",
    function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      var pct = Math.round((scrollY / max) * 100);
      [50, 90].forEach(function (t) {
        if (pct >= t && !fired[t]) {
          fired[t] = 1;
          window.dataLayer.push({
            event: "scroll_depth",
            percent: t,
            page_path: location.pathname,
            page_category: "compare_hub",
          });
          window.dataLayer.push({ percent: undefined }); // clear
        }
      });
    },
    { passive: true },
  );

  // Mobile menu (below 1000px): the hamburger turns into a close (X) icon.
  (function () {
    var tg = document.querySelector(".nav-toggle"),
      nv = document.getElementById("site-nav");
    if (!tg || !nv) return;
    function setMenu(open) {
      nv.classList.toggle("is-open", open);
      tg.setAttribute("aria-expanded", open ? "true" : "false");
      tg.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    tg.addEventListener("click", function () {
      var open = tg.getAttribute("aria-expanded") !== "true";
      setMenu(open);
      if (open)
        window.dataLayer.push({
          event: "nav_menu_open",
          page_path: location.pathname,
          page_category: "compare_hub",
        });
    });
    nv.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && tg.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        tg.focus();
      }
    });
    if (window.matchMedia)
      window
        .matchMedia("(min-width:1001px)")
        .addEventListener("change", function (e) {
          if (e.matches) setMenu(false);
        });
  })();
})();
