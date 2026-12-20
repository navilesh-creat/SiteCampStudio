/* Accessible expandable FAQ accordion.
 * Uses progressive enhancement: answers remain in static HTML for SEO and no-JS users.
 */

export function initFaq() {
  const triggers = document.querySelectorAll("[data-faq-trigger]");
  if (!triggers.length) return;

  for (const trigger of triggers) {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) continue;

    /* Collapse panels on JS init except any marked open by default */
    const initiallyOpen = trigger.getAttribute("aria-expanded") === "true";
    panel.hidden = !initiallyOpen;

    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  }
}
