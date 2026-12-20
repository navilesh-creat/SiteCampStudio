/* Subtle timeline line-draw animation.
 * Never hides any text or cards when JS is disabled or prefers-reduced-motion is set.
 */

export function initReveal() {
  const timelines = document.querySelectorAll("[data-timeline-animate], [data-vtimeline-animate]");
  if (!timelines.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    return;
  }

  for (const el of timelines) {
    const className = el.hasAttribute("data-vtimeline-animate")
      ? "vtimeline-animate"
      : "timeline-animate";
    el.classList.add(className);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    {
      rootMargin: "0px 0px -30px 0px",
      threshold: 0.15
    }
  );

  for (const el of timelines) {
    observer.observe(el);
  }
}
