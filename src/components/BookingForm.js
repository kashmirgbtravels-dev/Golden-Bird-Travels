"use client";

import { ArrowRight, Loader2, Lock, Mail, Phone, User, Users } from "lucide-react";
import { business, telHref } from "@/lib/site";
import FormStatus from "./FormStatus";
import useEnquirySubmit from "./useEnquirySubmit";
import { a11y } from "./IconField";

const travellerOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11-15", "16-25", "26+"];

/** Error text: red on the white mobile card, light red on the frosted desktop bar. */
const Err = ({ id, msg }) =>
  msg ? (
    <p id={`${id}-error`} role="alert" className="mt-1 text-left text-xs font-semibold text-red-600 lg:text-red-200">
      {msg}
    </p>
  ) : null;

/** Input with a leading icon. */
function Field({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" aria-hidden="true" />
      {children}
    </div>
  );
}

/**
 * Quick quote form on the hero image.
 * Mobile: white card with a title. Desktop (lg): single frosted row.
 */
export default function BookingForm() {
  const { errors, status, message, handleSubmit } = useEnquirySubmit("quick-quote");
  const loading = status === "loading";
  const input = "field h-12 pl-10 lg:h-12";

  return (
    <div className="mx-auto w-full max-w-md lg:max-w-4xl" data-section="hero-form">
      <form
        noValidate
        onSubmit={handleSubmit}
        aria-label="Quick quote form"
        className="grid grid-cols-2 gap-2.5 rounded-2xl bg-white p-3.5 text-left shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] lg:grid-cols-[1fr_1.15fr_1fr_1fr_auto] lg:items-start lg:bg-white/15 lg:p-2.5 lg:shadow-none lg:ring-1 lg:ring-white/25 lg:backdrop-blur-md"
      >
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div className="col-span-2 flex items-center justify-between gap-3 lg:hidden">
          <p className="text-base font-bold text-navy">
            Get a <span className="text-brand">Free Quote</span>
          </p>
        </div>

        <div>
          <label htmlFor="qq-name" className="sr-only">Your name</label>
          <Field icon={User}>
            <input type="text" autoComplete="name" placeholder="Your name" {...a11y("name", errors, "qq-name")} className={input} required />
          </Field>
          <Err id="qq-name" msg={errors.name} />
        </div>

        <div>
          <label htmlFor="qq-email" className="sr-only">Email (optional)</label>
          <Field icon={Mail}>
            <input type="email" autoComplete="email" placeholder="Email" {...a11y("email", errors, "qq-email")} className={input} />
          </Field>
          <Err id="qq-email" msg={errors.email} />
        </div>

        <div>
          <label htmlFor="qq-phone" className="sr-only">Phone number</label>
          <Field icon={Phone}>
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="Mobile no." {...a11y("phone", errors, "qq-phone")} className={input} required />
          </Field>
          <Err id="qq-phone" msg={errors.phone} />
        </div>

        <div>
          <label htmlFor="qq-travellers" className="sr-only">Number of travellers</label>
          <Field icon={Users}>
            <select {...a11y("travellers", errors, "qq-travellers")} className={input} defaultValue="2" required>
              {travellerOptions.map((n) => (
                <option key={n} value={n}>
                  {n} {n === "1" ? "Traveller" : "Travellers"}
                </option>
              ))}
            </select>
          </Field>
          <Err id="qq-travellers" msg={errors.travellers} />
        </div>

        <button type="submit" className="btn-primary col-span-2 h-12 whitespace-nowrap px-6 text-[15px] lg:col-span-1 lg:mt-0" disabled={loading || status === "success"} data-cta>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Get My Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        {/* Trust strip (mobile card): real, verifiable details only. */}
        <div className="col-span-2 -mx-3.5 -mb-3.5 mt-1 flex items-center justify-between gap-2 rounded-b-2xl border-t border-slate-100 bg-slate-50 px-3.5 py-2.5 text-[11.5px] lg:hidden">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-soft">
            <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> Details kept private
          </span>
          <a href={telHref(0)} className="inline-flex items-center gap-1.5 font-bold text-navy" data-track-label="Hero card: call owner">
            <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {business.phones[0].display}
          </a>
        </div>
      </form>

      {status !== "idle" ? (
        <div className="mt-3 text-left">
          <FormStatus status={status} message={message} />
        </div>
      ) : null}
    </div>
  );
}
