// Thin wrapper around the GTM dataLayer. Configure tags/triggers inside GTM
// using these event names: cta_click, phone_click, whatsapp_click, email_click,
// generate_lead (fired ONLY after the server confirms a successful submission).

export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function trackLeadConversion(params = {}) {
  track("generate_lead", params);

  // Optional direct Google Ads conversion when not handled in GTM.
  const sendTo = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION;
  if (sendTo && typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: sendTo });
  }
}

export const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "/api/enquiry";

/** POSTs JSON to the configured endpoint. Resolves only on a genuine 2xx response. */
export async function submitEnquiry(payload) {
  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...payload, page: typeof window !== "undefined" ? window.location.href : "" }),
  });
  let body = {};
  try {
    body = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok || body.ok === false) {
    const err = new Error(body.message || "We could not send your enquiry right now.");
    err.fieldErrors = body.errors;
    throw err;
  }
  return body;
}

/** Lets package/stay cards pre-fill the main enquiry form. */
export function prefillEnquiry(detail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("gbt:prefill", { detail }));
}
