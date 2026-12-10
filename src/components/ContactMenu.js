"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { business, telHref, whatsappHref } from "@/lib/site";

/** "Call / WhatsApp Now" button with a small menu of the real contact options. */
export default function ContactMenu({ className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`} data-section="header">
      <button
        type="button"
        className="btn-primary px-5 py-3"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        data-cta
        data-track-label="Call / WhatsApp Now"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call / WhatsApp Now</span>
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+10px)] w-72 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 text-ink shadow-lift"
        >
          <a role="menuitem" href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-mist" data-track-location="header-menu">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </span>
            <span>
              <span className="block text-sm font-semibold">Chat on WhatsApp</span>
              <span className="block text-xs text-ink-soft">{business.phones[business.whatsappIndex].display}</span>
            </span>
          </a>
          {business.phones.map((p, i) => (
            <a key={p.e164} role="menuitem" href={telHref(i)} className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-mist" data-track-location="header-menu">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Call {p.display}</span>
                <span className="block text-xs text-ink-soft">{i === 0 ? "Primary number" : "Alternate number"}</span>
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
