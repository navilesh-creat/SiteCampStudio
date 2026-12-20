/* Copy-to-clipboard button for the studio email address. */

import { showToast } from "./toast.js";

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  textarea.remove();
  if (!ok) {
    throw new Error("Copy command unavailable");
  }
}

export function initClipboard() {
  const buttons = document.querySelectorAll("[data-copy-email]");
  if (!buttons.length) return;

  for (const button of buttons) {
    const labelEl = button.querySelector("[data-copy-label]");
    const defaultLabel = labelEl ? labelEl.textContent : "Copy";

    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy-email") || "";
      if (!value) return;

      try {
        await copyText(value);
        button.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "Copied";
        showToast(`Email copied: ${value}`, "success", 3000);

        window.setTimeout(() => {
          button.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = defaultLabel;
        }, 2500);
      } catch {
        showToast("Could not copy automatically. Please copy the email address manually.", "error", 4000);
      }
    });
  }
}
