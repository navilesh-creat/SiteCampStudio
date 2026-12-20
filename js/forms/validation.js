/* Pure validation logic for the project enquiry form (no DOM code). */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s\-()]{7,20}$/;

export function isValidContact(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (EMAIL_RE.test(trimmed)) return true;
  if (PHONE_RE.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }
  return false;
}

export function validateEnquiryForm(values) {
  const errors = {};

  const name = (values.name || "").trim();
  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const contact = (values.contact || "").trim();
  if (!contact) {
    errors.contact = "Please enter an email address or phone number.";
  } else if (!isValidContact(contact)) {
    errors.contact = "Enter a valid email address or phone number.";
  }

  const businessType = (values.business_type || "").trim();
  if (!businessType) {
    errors.business_type = "Please choose your business type.";
  }

  const service = (values.service || "").trim();
  if (!service) {
    errors.service = "Please choose the service you need.";
  }

  const message = (values.message || "").trim();
  if (!message) {
    errors.message = "Please share a short note about your project.";
  } else if (message.length < 10) {
    errors.message = "Please include at least a short sentence about what you need.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}
