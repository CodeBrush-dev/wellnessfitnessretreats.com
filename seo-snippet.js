// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.wellnessfitnessretreats.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.wellnessfitnessretreats.com/","title_tag":"Wellness & Fitness Retreats | Wellness Fitness Retreats","meta_description":"Intentional wellness and fitness retreats with yoga, Pilates, mindfulness, luxury stays, tranquil settings and private chef-led experiences worldwide."},{"page_url":"https://www.wellnessfitnessretreats.com/retreats","title_tag":"Luxury Wellness Retreats & Fitness Escapes | Wellness Fitness Retreats","meta_description":"Explore luxury wellness retreats, fitness and yoga getaways with private chef cuisine, tranquil countryside settings, mindful movement and curated small groups."},{"page_url":"https://www.wellnessfitnessretreats.com/application-page","title_tag":"Apply for Wellness & Fitness Retreats | Wellness Fitness Retreats","meta_description":"Apply for curated wellness and fitness retreats with yoga, Pilates, private chef dining and small-group experiences designed for growth, connection and renewal."},{"page_url":"https://www.wellnessfitnessretreats.com/certifications-personal-training","title_tag":"Personal Training & Wellness Coaching | Wellness Fitness Retreats","meta_description":"One-on-one personal training, Pilates, yoga and meditation guidance with customized wellness programs to support sustainable, lifelong health."},{"page_url":"https://www.wellnessfitnessretreats.com/events/southern-spain-womens-retreat","title_tag":"Women’s Retreats Croatia & Yoga Retreats Southern Spain | Wellness Fitness Retreats","meta_description":"Southern Spain women’s luxury yoga and Pilates retreat in tranquil countryside Benissa with private chef, pool, scenic hikes and curated small-group experiences."},{"page_url":"https://www.wellnessfitnessretreats.com/events/southern-spain-open-to-all","title_tag":"Yoga Retreats Southern Spain & Couples Retreats Benissa Spain | Wellness Fitness Retreats","meta_description":"Open-to-all luxury yoga and Pilates retreat in Benissa, Southern Spain with tranquil countryside villa, lagoon pool, private chef and curated excursions."},{"page_url":"https://www.wellnessfitnessretreats.com/events/casa-kismet-costa-rica","title_tag":"Mindfulness Retreats Costa Rica & Active Adventure Retreats | Wellness Fitness Retreats","meta_description":"Mindfulness retreat in Nosara, Costa Rica with yoga, Pilates, surf, jungle views, private chef meals and active adventure in a boutique wellness sanctuary."}],"keywords":["wellness retreats","fitness retreats","yoga retreats southern spain","mindfulness retreats costa rica","women’s retreats croatia","couples retreats benissa spain","luxury wellness retreats","active adventure retreats","tranquil countryside retreats","private chef retreats"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.wellnessfitnessretreats.com/#organization",
  "name": "Wellness Fitness Retreats",
  "url": "https://www.wellnessfitnessretreats.com/",
  "description": "Wellness Fitness Retreats offers intentional yoga and Pilates retreats and personalized fitness training focused on mindfulness, movement, and rejuvenation of mind, body, and spirit.",
  "logo": "https://static.wixstatic.com/media/63fe1a_f820672580454515bfcabfbce283ee14~mv2.png/v1/fill/w_500,h_500,al_c,q_85,enc_avif,quality_auto/Sophia's%20Wellness%20Fitness%20Retreats_LOGO.png",
  "image": [
    "https://static.wixstatic.com/media/63fe1a_f820672580454515bfcabfbce283ee14~mv2.png/v1/fill/w_500,h_500,al_c,q_85,enc_avif,quality_auto/Sophia's%20Wellness%20Fitness%20Retreats_LOGO.png",
    "https://static.wixstatic.com/media/63fe1a_1203c12020244a98aefd52d28556252e~mv2.png/v1/crop/x_75,y_15,w_386,h_511/fill/w_462,h_613,al_c,lg_1,q_85,enc_avif,quality_auto/63fe1a_1203c12020244a98aefd52d28556252e~mv2.png"
  ],
  "foundingDate": "2009",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Charlottesville",
    "addressRegion": "VA",
    "addressCountry": "US"
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Sophia",
    "description": "Sophia is a personal trainer and fitness counselor certified by the International Sports Science Association (ISSA), and the founder of Wellness Fitness Retreats, combining travel, yoga, Pilates, and mindful movement since 2009.",
    "image": "https://static.wixstatic.com/media/63fe1a_1203c12020244a98aefd52d28556252e~mv2.png/v1/crop/x_75,y_15,w_386,h_511/fill/w_462,h_613,al_c,lg_1,q_85,enc_avif,quality_auto/63fe1a_1203c12020244a98aefd52d28556252e~mv2.png",
    "jobTitle": "Personal Trainer and Retreat Leader"
  },
  "department": [
    {
      "@type": "LocalBusiness",
      "name": "Wellness Fitness Retreats - Personal Training",
      "description": "Personal fitness training, private Pilates and yoga lessons, meditation guidance, and full wellness packages with individualized programs.",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Charlottesville, Virginia"
      },
      "provider": {
        "@type": "Person",
        "name": "Sophia"
      },
      "serviceType": [
        "Personal Fitness Training",
        "Private Pilates Lessons",
        "Private Yoga Lessons",
        "Meditation Guidance",
        "Full Wellness Package"
      ]
    }
  ],
  "event": [
    {
      "@type": "Event",
      "@id": "https://www.wellnessfitnessretreats.com/events/southern-spain-womens-retreat",
      "name": "Southern Spain - Women's Retreat",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "startDate": "2026-09-02",
      "endDate": "2026-09-08",
      "description": "A women's yoga and Pilates luxury retreat at Oodles Retreat Benisa in Alicante, Southern Spain, featuring daily movement, private chef, lagoon pool, scenic hikes, and curated excursions.",
      "image": "https://static.wixstatic.com/media/63fe1a_5ca5d9208255415e9c91461c2098cd69~mv2.png/v1/fill/w_49,h_20,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_auto/63fe1a_5ca5d9208255415e9c91461c2098cd69~mv2.png",
      "location": {
        "@type": "Place",
        "name": "Oodles Retreat Benisa",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Alicante",
          "addressCountry": "ES"
        }
      },
      "organizer": {
        "@type": "Organization",
        "name": "Wellness Fitness Retreats",
        "url": "https://www.wellnessfitnessretreats.com/"
      }
    },
    {
      "@type": "Event",
      "@id": "https://www.wellnessfitnessretreats.com/events/southern-spain-open-to-all",
      "name": "Southern Spain - Open to All!",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "startDate": "2026-09-09",
      "endDate": "2026-09-15",
      "description": "An inclusive yoga and Pilates luxury retreat at Oodles Retreat Benisa in Alicante, Southern Spain, with daily movement, private chef, lagoon pool, and curated excursions.",
      "image": "https://static.wixstatic.com/media/63fe1a_21013b41ebad48749c0dabc30f311413~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_auto/63fe1a_21013b41ebad48749c0dabc30f311413~mv2.jpg",
      "location": {
        "@type": "Place",
        "name": "Oodles Retreat Benisa",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Alicante",
          "addressCountry": "ES"
        }
      },
      "organizer": {
        "@type": "Organization",
        "name": "Wellness Fitness Retreats",
        "url": "https://www.wellnessfitnessretreats.com/"
      }
    },
    {
      "@type": "Event",
      "@id": "https://www.wellnessfitnessretreats.com/events/casa-kismet-costa-rica",
      "name": "Casa Kismet - Costa Rica",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "startDate": "2027-01-30",
      "endDate": "2027-02-06",
      "description": "A deeply restorative yoga and Pilates retreat at Casa Kismet in Nosara, Costa Rica, with ocean views, fresh local cuisine, curated excursions, and time for relaxation, connection, and celebration.",
      "image": "https://static.wixstatic.com/media/63fe1a_1d4111beb59b41ee80a03e3a5dcf1c85~mv2.webp/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_auto/63fe1a_1d4111beb59b41ee80a03e3a5dcf1c85~mv2.webp",
      "location": {
        "@type": "Place",
        "name": "Casa Kismet",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "600 Meters South of Lagarta Lodge, Lot 76A Guanacaste Peninsula",
          "addressLocality": "Nosara",
          "postalCode": "50206",
          "addressCountry": "CR"
        }
      },
      "organizer": {
        "@type": "Organization",
        "name": "Wellness Fitness Retreats",
        "url": "https://www.wellnessfitnessretreats.com/"
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
