"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Mail, MessageSquare, Phone, Send, Sparkles, User, Users, X } from "lucide-react";
import IconField, { a11y } from "./IconField";
import FormStatus from "./FormStatus";
import useEnquirySubmit from "./useEnquirySubmit";

const travellerOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11-15", "16-25", "26+"];

export default function EnquiryForm({ idPrefix = "eq", initialTopic = "", listenPrefill = true, title, autoFocus = false, showBadge = true }) {
  const { errors, status, message, handleSubmit } = useEnquirySubmit("enquiry");
  const [topic, setTopic] = useState(initialTopic);
  const nameRef = useRef(null);
  const fid = (n) => `${idPrefix}-${n}`;

  useEffect(() => {
    if (autoFocus) nameRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  // Package / stay cards pre-fill the form.
  useEffect(() => {
    if (!listenPrefill) return;
    const onPrefill = (e) => {
      const { topic: t } = e.detail || {};
      if (t) setTopic(t);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener("gbt:prefill", onPrefill);
    return () => window.removeEventListener("gbt:prefill", onPrefill);
  }, [listenPrefill]);

  const loading = status === "loading";

  return (
    <form noValidate onSubmit={(e) => handleSubmit(e, { package: topic })} aria-label="Kashmir holiday enquiry form" data-section="contact-form">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold sm:text-2xl">
            {title || (
              <>
                Send Us Your <span className="text-brand">Enquiry</span>
              </>
            )}
          </h3>
          <p className="mt-0.5 text-sm text-ink-soft">Get a suggested itinerary and quotation.</p>
        </div>
        <span className={`${showBadge ? "sm:inline-flex" : ""} hidden shrink-0 items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand`}>
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Free Quote
        </span>
      </div>

      {topic ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-brand/30 bg-brand/5 px-3 py-2 text-sm">
          <p>
            <span className="text-ink-soft">Enquiring about: </span>
            <strong className="text-navy">{topic}</strong>
          </p>
          <button type="button" onClick={() => setTopic("")} aria-label="Clear selected package" className="rounded-full p-1 text-navy hover:bg-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 sm:mt-5 sm:gap-y-4">
        <IconField id={fid("name")} label="Full Name" icon={User} error={errors.name}>
          <input ref={nameRef} type="text" autoComplete="name" placeholder="Your full name" {...a11y("name", errors, fid("name"))} className="field" required />
        </IconField>

        <IconField id={fid("email")} label="Email" icon={Mail} error={errors.email} optional>
          <input type="email" autoComplete="email" placeholder="Your email" {...a11y("email", errors, fid("email"))} className="field" />
        </IconField>

        <IconField id={fid("phone")} label="Phone Number" icon={Phone} error={errors.phone}>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" {...a11y("phone", errors, fid("phone"))} className="field" required />
        </IconField>

        <IconField id={fid("travellers")} label="Travellers" icon={Users} error={errors.travellers}>
          <select {...a11y("travellers", errors, fid("travellers"))} className="field" defaultValue="2" required>
            {travellerOptions.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </IconField>

        <IconField id={fid("message")} label="Message" icon={MessageSquare} error={errors.message} optional className="col-span-2">
          <textarea rows={2} placeholder="Hotel preference, budget, occasion…" {...a11y("message", errors, fid("message"))} className="field h-11 resize-none sm:h-[72px]" />
        </IconField>
      </div>

      <div className="mt-4 space-y-2 sm:mt-5">
        <button type="submit" className="btn-primary h-11 w-full text-[15px] sm:h-12" disabled={loading || status === "success"} data-cta>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send My Enquiry <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <div aria-live="polite">
          <FormStatus status={status} message={message} />
        </div>
        <p className="text-center text-[11px] text-ink-soft">
          We&apos;ll only contact you about your trip. <a href="/privacy-policy" className="underline">Privacy Policy</a>
        </p>
      </div>
    </form>
  );
}
