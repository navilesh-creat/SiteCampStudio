/* Main bootstrap module for SiteCamp Studio. */

import { initNavigation } from "./ui/navigation.js";
import { initFaq } from "./ui/faq.js";
import { initReveal } from "./ui/reveal.js";
import { initClipboard } from "./ui/clipboard.js";
import { initConsentUI } from "./ui/consent-ui.js";
import { initTracking } from "./analytics/tracker.js";
import { initEnquiryForms } from "./forms/enquiry.js";

function bootstrap() {
  initNavigation();
  initFaq();
  initReveal();
  initClipboard();
  initConsentUI();
  initTracking();
  initEnquiryForms();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
