/* Cookie consent banner and preference panel UI. */

import { getConsent, saveConsent } from "../analytics/consent.js";
import { showToast } from "./toast.js";

export function initConsentUI() {
  const banner = document.querySelector("[data-consent-banner]");
  const modal = document.querySelector("[data-consent-modal]");
  const analyticsToggle = document.querySelector("[data-consent-analytics]");
  const openPrefsButtons = document.querySelectorAll("[data-open-consent-prefs]");
  const acceptAllButtons = document.querySelectorAll("[data-consent-accept]");
  const rejectButtons = document.querySelectorAll("[data-consent-reject]");
  const savePrefsButton = document.querySelector("[data-consent-save]");
  const closeModalButton = document.querySelector("[data-consent-close]");

  if (!banner && !modal) return;

  let lastOpener = null;

  const getFocusable = () => {
    if (!modal) return [];
    return Array.from(
      modal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  };

  const hideBanner = () => {
    if (banner) banner.hidden = true;
  };

  const showBanner = () => {
    if (banner) banner.hidden = false;
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastOpener && typeof lastOpener.focus === "function" && lastOpener.isConnected) {
      lastOpener.focus();
    }
    lastOpener = null;
  };

  const openModal = (opener) => {
    lastOpener = opener || document.activeElement;
    const current = getConsent();
    if (analyticsToggle) {
      analyticsToggle.checked = Boolean(current && current.analytics);
    }
    if (modal) {
      modal.hidden = false;
      const focusable = getFocusable();
      if (focusable.length) {
        focusable[0].focus();
      }
    }
  };

  if (!getConsent()) {
    showBanner();
  }

  for (const btn of openPrefsButtons) {
    btn.addEventListener("click", () => {
      const opener = btn;
      const bannerWasHidden = banner ? banner.hidden : true;
      hideBanner();
      openModal(bannerWasHidden ? opener : document.body);
    });
  }

  for (const btn of acceptAllButtons) {
    btn.addEventListener("click", () => {
      saveConsent({ analytics: true });
      hideBanner();
      closeModal();
      showToast("Cookie preferences saved. Analytics enabled.", "success", 3000);
    });
  }

  for (const btn of rejectButtons) {
    btn.addEventListener("click", () => {
      saveConsent({ analytics: false });
      hideBanner();
      closeModal();
      showToast("Cookie preferences saved. Only necessary cookies allowed.", "info", 3000);
    });
  }

  if (savePrefsButton) {
    savePrefsButton.addEventListener("click", () => {
      const allowAnalytics = Boolean(analyticsToggle && analyticsToggle.checked);
      saveConsent({ analytics: allowAnalytics });
      hideBanner();
      closeModal();
      showToast(
        allowAnalytics
          ? "Cookie preferences saved. Analytics enabled."
          : "Cookie preferences saved. Only necessary cookies allowed.",
        "success",
        3000
      );
    });
  }

  if (closeModalButton) {
    closeModalButton.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !modal.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !modal.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    });
  }
}
