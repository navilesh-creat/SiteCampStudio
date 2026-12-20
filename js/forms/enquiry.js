/* Project enquiry form handling: validation, honeypot, UTM capture, Web3Forms submit. */

import { SITE_CONFIG } from "../config/site-config.js";
import { validateEnquiryForm } from "./validation.js";
import { captureUtmParams, trackEvent } from "../analytics/tracker.js";
import { showToast } from "../ui/toast.js";

function setFieldError(form, fieldName, message) {
  const field = form.querySelector(`[name="${fieldName}"]`);
  if (!field) return;

  const wrapper = field.closest(".field");
  const errorEl = wrapper ? wrapper.querySelector(".field-error") : null;

  if (message) {
    if (wrapper) wrapper.classList.add("has-error");
    field.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  } else {
    if (wrapper) wrapper.classList.remove("has-error");
    field.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }
}

function getFormValues(form) {
  const data = new FormData(form);
  return {
    name: String(data.get("name") || ""),
    contact: String(data.get("contact") || ""),
    business_type: String(data.get("business_type") || ""),
    service: String(data.get("service") || ""),
    budget: String(data.get("budget") || ""),
    message: String(data.get("message") || ""),
    botcheck: String(data.get("botcheck") || "")
  };
}

function setStatus(statusEl, type, text) {
  if (!statusEl) return;
  statusEl.hidden = false;
  statusEl.className = `form-status form-status-${type}`;
  statusEl.textContent = text;
}

function isKeyConfigured(key) {
  return Boolean(key && !key.startsWith("REPLACE_WITH_"));
}

export function initEnquiryForms() {
  const forms = document.querySelectorAll("[data-enquiry-form]");
  if (!forms.length) return;

  const utm = captureUtmParams();

  for (const form of forms) {
    let started = false;
    const statusEl = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

    const markStarted = () => {
      if (started) return;
      started = true;
      trackEvent("form_start", {
        form_id: form.id || "enquiry_form",
        page_path: window.location.pathname
      });
    };

    form.addEventListener("focusin", markStarted);

    form.addEventListener("input", (event) => {
      const target = event.target;
      if (target && target.name) {
        const wrapper = target.closest(".field");
        if (wrapper && wrapper.classList.contains("has-error")) {
          setFieldError(form, target.name, "");
        }
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusEl) statusEl.hidden = true;

      const values = getFormValues(form);

      /* Silent honeypot stop for spam bots */
      if (values.botcheck.trim() !== "") {
        setStatus(
          statusEl,
          "success",
          "Thank you for reaching out. We have received your message."
        );
        form.reset();
        return;
      }

      const result = validateEnquiryForm(values);
      const fieldNames = ["name", "contact", "business_type", "service", "message"];
      let firstInvalid = null;

      for (const name of fieldNames) {
        const msg = result.errors[name] || "";
        setFieldError(form, name, msg);
        if (msg && !firstInvalid) {
          firstInvalid = form.querySelector(`[name="${name}"]`);
        }
      }

      if (!result.valid) {
        trackEvent("form_submit_error", {
          reason: "validation",
          form_id: form.id || "enquiry_form"
        });
        setStatus(
          statusEl,
          "error",
          "Please fix the highlighted fields before sending your enquiry."
        );
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!isKeyConfigured(SITE_CONFIG.web3formsKey)) {
        trackEvent("form_submit_error", {
          reason: "unconfigured_key",
          form_id: form.id || "enquiry_form"
        });
        setStatus(
          statusEl,
          "error",
          `This enquiry form is not connected yet. Please email us directly at ${SITE_CONFIG.email} or call ${SITE_CONFIG.phoneDisplay}.`
        );
        showToast(
          "Form key not configured yet. Please use email or phone for now.",
          "error"
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Sending enquiry...';
      }

      const contactValue = values.contact.trim();
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactValue);

      const payload = {
        access_key: SITE_CONFIG.web3formsKey,
        subject: `New project enquiry from ${values.name.trim()} (${values.service})`,
        from_name: SITE_CONFIG.studioName,
        name: values.name.trim(),
        contact: contactValue,
        ...(isEmail ? { email: contactValue } : {}),
        business_type: values.business_type,
        service: values.service,
        budget: values.budget || "Not specified",
        message: values.message.trim(),
        page_url: window.location.href,
        ...utm
      };

      try {
        const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (!response.ok || !data || data.success !== true) {
          const message = (data && data.message)
            ? data.message
            : "We could not send your enquiry right now. Please try again or email us directly.";
          throw new Error(message);
        }

        trackEvent("form_submit_success", {
          service: values.service,
          business_type: values.business_type,
          form_id: form.id || "enquiry_form"
        });

        form.reset();
        setStatus(
          statusEl,
          "success",
          "Thank you. Your project enquiry has been sent. We will reply using your preferred email or phone."
        );
        showToast("Enquiry sent. Thank you for contacting SiteCamp Studio.", "success");
      } catch (error) {
        trackEvent("form_submit_error", {
          reason: "network_or_api",
          form_id: form.id || "enquiry_form"
        });

        const fallbackMsg = `Could not send your enquiry right now. Please check your connection and try again, or email ${SITE_CONFIG.email}.`;
        setStatus(statusEl, "error", error instanceof Error && error.message ? `${error.message} You can also email ${SITE_CONFIG.email}.` : fallbackMsg);
        showToast("Network error while sending enquiry. Please try again.", "error");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
}
