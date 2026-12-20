/* Cookie consent state storage and gating logic (no DOM code). */

import { SITE_CONFIG } from "../config/site-config.js";

const DEFAULT_PREFERENCES = {
  necessary: true,
  analytics: false,
  version: SITE_CONFIG.consentVersion,
  updatedAt: null
};

const listeners = new Set();

export function getConsent() {
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.consentStorageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.version !== SITE_CONFIG.consentVersion) return null;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      version: parsed.version,
      updatedAt: parsed.updatedAt || null
    };
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent() {
  const consent = getConsent();
  return Boolean(consent && consent.analytics);
}

export function clearAnalyticsCookies() {
  try {
    const rawCookies = document.cookie ? document.cookie.split(";") : [];
    const names = rawCookies
      .map((entry) => entry.split("=")[0].trim())
      .filter((name) => name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat"));

    if (!names.length) return;

    const host = window.location.hostname;
    const hostParts = host ? host.split(".") : [];
    const domains = [""];
    if (host && host !== "localhost") {
      domains.push(host, `.${host}`);
      if (hostParts.length >= 2) {
        const rootDomain = hostParts.slice(-2).join(".");
        domains.push(rootDomain, `.${rootDomain}`);
      }
    }

    const expiry = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
    for (const name of names) {
      for (const domain of domains) {
        const domainAttr = domain ? `; domain=${domain}` : "";
        document.cookie = `${name}=; ${expiry}; path=/${domainAttr}`;
      }
    }
  } catch {
    /* Ignore cookie access errors in restricted contexts. */
  }
}

export function saveConsent({ analytics }) {
  const allowAnalytics = Boolean(analytics);
  const next = {
    ...DEFAULT_PREFERENCES,
    analytics: allowAnalytics,
    updatedAt: new Date().toISOString()
  };

  if (!allowAnalytics) {
    clearAnalyticsCookies();
  }

  try {
    window.localStorage.setItem(SITE_CONFIG.consentStorageKey, JSON.stringify(next));
  } catch {
    /* Storage may be unavailable in strict private mode; still notify listeners. */
  }

  for (const listener of listeners) {
    try {
      listener(next);
    } catch {
      /* Ignore listener errors so other subscribers run. */
    }
  }

  return next;
}

export function onConsentChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}
