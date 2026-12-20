/* Accessible toast notifications. */

let regionEl = null;

function ensureRegion() {
  if (regionEl) return regionEl;
  regionEl = document.querySelector("[data-toast-region]");
  if (!regionEl) {
    regionEl = document.createElement("div");
    regionEl.className = "toast-region";
    regionEl.setAttribute("data-toast-region", "");
    regionEl.setAttribute("aria-live", "polite");
    regionEl.setAttribute("aria-atomic", "true");
    document.body.appendChild(regionEl);
  }
  return regionEl;
}

export function showToast(message, variant = "info", durationMs = 4500) {
  const region = ensureRegion();
  const toast = document.createElement("div");
  toast.className = `toast toast-${variant}`;
  toast.setAttribute("role", variant === "error" ? "alert" : "status");

  const text = document.createElement("span");
  text.textContent = message;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "toast-close";
  closeBtn.setAttribute("aria-label", "Dismiss notification");
  closeBtn.innerHTML = "&times;";

  const dismiss = () => {
    toast.remove();
  };

  closeBtn.addEventListener("click", dismiss);
  toast.append(text, closeBtn);
  region.appendChild(toast);

  if (durationMs > 0) {
    window.setTimeout(dismiss, durationMs);
  }
}
