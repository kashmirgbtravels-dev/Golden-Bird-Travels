"use client";

import { useEffect } from "react";
import { track } from "@/lib/tracking";

// One delegated listener tracks every phone, WhatsApp, email and CTA click on the site.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest("a, button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const location = el.dataset.trackLocation || el.closest("[data-section]")?.dataset.section || "unknown";
      const label = (el.dataset.trackLabel || el.textContent || "").trim().slice(0, 80);

      if (href.startsWith("tel:")) track("phone_click", { phone_number: href.slice(4), click_location: location });
      else if (href.includes("wa.me/")) track("whatsapp_click", { click_location: location });
      else if (href.startsWith("mailto:")) track("email_click", { click_location: location });
      else if (el.hasAttribute("data-cta")) track("cta_click", { cta_label: label, cta_target: href, click_location: location });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
