/* Google Analytics 4 loader and conversion event tracker.
 * Strict rule: GA4 script loads ONLY after the user grants analytics consent.
 */

import { SITE_CONFIG } from "../config/site-config.js";
import { hasAnalyticsConsent, onConsentChange } from "./consent.js";

let gaLoaded = false;

function isConfiguredMeasurementId(id) {
  return typeof id === "string" && /^G-[A-Z0-9]+$/i.test(id.trim());
}

export function loadGA4IfConsented() {
  if (gaLoaded) return;
  if (!hasAnalyticsConsent()) return;

  const measurementId = SITE_CONFIG.ga4MeasurementId;
  if (!isConfiguredMeasurementId(measurementId)) return;

  gaLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

export function trackEvent(eventName, params = {}) {
  if (!hasAnalyticsConsent()) return;
  if (typeof window.gtag !== "function") return;

  try {
    window.gtag("event", eventName, params);
  } catch {
    /* Analytics must never interrupt user actions. */
  }
}

export function captureUtmParams() {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  const params = new URLSearchParams(window.location.search);
  const found = {};

  for (const key of keys) {
    const val = params.get(key);
    if (val) {
      found[key] = val.trim().slice(0, 120);
    }
  }

  try {
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem("sitecamp_utm", JSON.stringify(found));
      return found;
    }
    const stored = window.sessionStorage.getItem("sitecamp_utm");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return found;
  }
}

export function initTracking() {
  captureUtmParams();
  loadGA4IfConsented();

  onConsentChange((consent) => {
    if (consent.analytics) {
      loadGA4IfConsented();
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("a, button") : null;
    if (!target) return;

    const href = target.getAttribute("href") || "";
    if (href.startsWith("tel:")) {
      trackEvent("phone_click", {
        link_location: target.dataset.trackLocation || "page"
      });
      return;
    }

    if (href.startsWith("mailto:")) {
      trackEvent("email_click", {
        link_location: target.dataset.trackLocation || "page"
      });
      return;
    }

    if (href.startsWith("https://wa.me/")) {
      trackEvent("whatsapp_click", {
        link_location: target.dataset.trackLocation || "page"
      });
      return;
    }

    const ctaName = target.dataset.trackCta;
    if (ctaName) {
      trackEvent("cta_click", {
        cta_name: ctaName,
        page_path: window.location.pathname
      });
    }
  });
}
