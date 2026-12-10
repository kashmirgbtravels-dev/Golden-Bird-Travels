"use client";

import { ArrowRight } from "lucide-react";
import { prefillEnquiry } from "@/lib/tracking";

/**
 * Opens the popup enquiry form for this package / stay.
 * Without JavaScript (or if no popup is mounted) it falls back to the contact form at #contact.
 */
export default function EnquireButton({ label = "Enquire Now", topic, destination, className = "btn-primary", srContext }) {
  return (
    <a
      href="#contact"
      className={className}
      data-cta
      data-track-label={`${label}: ${topic}`}
      onClick={(e) => {
        if (document.getElementById("enquiry-modal-root")) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent("gbt:open-enquiry", { detail: { topic } }));
        } else {
          prefillEnquiry({ topic, destination });
        }
      }}
    >
      {label}
      {srContext ? <span className="sr-only">{label ? ` about ${srContext}` : srContext}</span> : null}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
