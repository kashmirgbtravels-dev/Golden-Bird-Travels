"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateEnquiry } from "@/lib/validation";
import { submitEnquiry, trackLeadConversion } from "@/lib/tracking";

/**
 * Shared submit logic: validate → POST → (only on genuine success) fire conversion → thank-you page.
 * status: idle | loading | success | error
 */
export default function useEnquirySubmit(formType) {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e, extra = {}) {
    e.preventDefault();
    if (status === "loading") return;
    const values = { ...Object.fromEntries(new FormData(e.currentTarget).entries()), ...extra, formType };
    const { errors: v } = validateEnquiry(values);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("idle");
      const first = e.currentTarget.querySelector(`[name="${Object.keys(v)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      await submitEnquiry(values);
      setStatus("success");
      setMessage("Thank you! Your enquiry has been sent. Taking you to the confirmation page…");
      trackLeadConversion({ form_type: formType, destination: values.destination || "" });
      try {
        sessionStorage.setItem("gbt_enquiry_sent", "1");
      } catch {}
      setTimeout(() => router.push("/thank-you"), 900);
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      setStatus("error");
      setMessage(err.message || "Something went wrong. Please try again, or call / WhatsApp us directly.");
    }
  }

  return { errors, status, message, handleSubmit };
}
