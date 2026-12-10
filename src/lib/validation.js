// Shared by the browser forms and the /api/enquiry route.

const digitsOnly = (v = "") => String(v).replace(/[^\d+]/g, "");

/**
 * Accepts Indian mobiles (10 digits starting 6-9, optional +91 / 91 / 0 prefix)
 * and international numbers written with a leading + (8 to 15 digits).
 */
export function isValidPhone(value) {
  const v = digitsOnly(value);
  if (/^(?:\+91|91|0)?[6-9]\d{9}$/.test(v)) return true;
  if (/^\+(?!91)\d{8,15}$/.test(v)) return true;
  return false;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
}

const clean = (v, max = 500) => String(v ?? "").trim().slice(0, max);

/** Returns { data, errors }. `errors` is an object keyed by field name. */
export function validateEnquiry(input = {}) {
  const type = input.formType === "quick-quote" ? "quick-quote" : "enquiry";
  const errors = {};
  const data = { formType: type };

  data.phone = clean(input.phone, 30);
  if (!data.phone) errors.phone = "Please enter your phone number.";
  else if (!isValidPhone(data.phone)) errors.phone = "Please enter a valid 10-digit mobile number (or +country code).";

  // Both forms: name, phone, travellers
  data.name = clean(input.name, 80);
  if (!data.name || data.name.length < 2) errors.name = "Please enter your name.";

  data.travellers = clean(input.travellers, 20);
  if (!data.travellers) errors.travellers = "Please select number of travellers.";

  // Optional on both forms, but must be valid if entered
  data.email = clean(input.email, 120);
  if (data.email && !isValidEmail(data.email)) errors.email = "Please enter a valid email address.";

  if (type === "enquiry") {
    data.message = clean(input.message, 2000);
    data.package = clean(input.package, 100);
  }

  return { data, errors };
}
