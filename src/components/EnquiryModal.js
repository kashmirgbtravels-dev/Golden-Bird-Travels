"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

/**
 * Popup enquiry form. Opened by any EnquireButton (event "gbt:open-enquiry").
 * Uses the native <dialog> for focus trapping, Esc-to-close and a backdrop.
 */
// Auto-open on page load. OFF until enquiry email delivery (ENQUIRY_WEBHOOK_URL) is set up; set to true to turn it back on.
const AUTO_OPEN = false;
// How long after page load the popup opens by itself (milliseconds).
const AUTO_OPEN_DELAY_MS = 1500;

export default function EnquiryModal() {
  const ref = useRef(null);
  const [state, setState] = useState({ open: false, topic: "", auto: false, key: 0 });

  useEffect(() => {
    const onOpen = (e) => setState((s) => ({ open: true, topic: e.detail?.topic || "", auto: !!e.detail?.auto, key: s.key + 1 }));
    window.addEventListener("gbt:open-enquiry", onOpen);

    // Auto-open once per browser session, shortly after the page loads.
    // Skipped if the visitor already saw it or already sent an enquiry this session.
    let timer;
    try {
      if (AUTO_OPEN && !sessionStorage.getItem("gbt_popup_seen") && !sessionStorage.getItem("gbt_enquiry_sent")) {
        timer = setTimeout(() => {
          if (document.querySelector("dialog[open]")) return;
          sessionStorage.setItem("gbt_popup_seen", "1");
          window.dispatchEvent(new CustomEvent("gbt:open-enquiry", { detail: { topic: "", auto: true } }));
        }, AUTO_OPEN_DELAY_MS);
      }
    } catch {}

    return () => {
      clearTimeout(timer);
      window.removeEventListener("gbt:open-enquiry", onOpen);
    };
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (state.open && !d.open) {
      d.showModal();
      // Auto-opened: don't focus an input, so phone keyboards don't pop up uninvited.
      if (!state.auto) d.querySelector("#pop-name")?.focus();
    }
    if (!state.open && d.open) d.close();
    document.documentElement.style.overflow = state.open ? "hidden" : "";
  }, [state.open]);

  const close = () => setState((s) => ({ ...s, open: false }));

  return (
    <dialog
      id="enquiry-modal-root"
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="modal-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-lg overflow-visible rounded-2xl bg-transparent p-0 backdrop:bg-navy-900/70 backdrop:backdrop-blur-sm"
    >
      {state.open ? (
        <div className="animate-rise relative max-h-[90svh] overflow-y-auto rounded-2xl bg-white p-5 shadow-lift sm:p-7">
          <button
            type="button"
            onClick={close}
            aria-label="Close enquiry form"
            className="absolute right-3 top-3 rounded-full p-1.5 text-navy transition hover:bg-mist"
          >
            <X className="h-5 w-5" />
          </button>
          <span id="modal-title" className="sr-only">
            Enquiry form{state.topic ? `: ${state.topic}` : ""}
          </span>
          <EnquiryForm
            key={state.key}
            idPrefix="pop"
            initialTopic={state.topic}
            listenPrefill={false}
            autoFocus={!state.auto}
            showBadge={false}
            title={
              <>
                Get a <span className="text-brand">Free Quote</span>
              </>
            }
          />
        </div>
      ) : null}
    </dialog>
  );
}
