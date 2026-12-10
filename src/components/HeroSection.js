import Image from "next/image";
import { BadgeCheck, Lock, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import BookingForm from "./BookingForm";
import WhatsAppIcon from "./WhatsAppIcon";
import { business, mailHref, telHref, whatsappHref } from "@/lib/site";

const trustPoints = [
  { icon: BadgeCheck, label: "Local Srinagar Travel Agency" },
  { icon: UserCheck, label: `Owner-managed: ${business.owner}` },
  { icon: Phone, label: `Direct call ${business.phones[0].display}`, href: telHref(0) },
  { icon: Lock, label: "Your details stay private" },
];

const socials = [
  { href: whatsappHref(), label: "WhatsApp Golden Bird Travels", icon: <WhatsAppIcon className="h-4 w-4" />, external: true },
  { href: telHref(0), label: `Call ${business.phones[0].display}`, icon: <Phone className="h-4 w-4" aria-hidden="true" /> },
  { href: mailHref(), label: `Email ${business.email}`, icon: <Mail className="h-4 w-4" aria-hidden="true" /> },
];

export default function HeroSection() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex flex-col sm:min-h-[88svh] overflow-hidden bg-navy lg:max-h-[900px] lg:min-h-[100svh]"
        data-section="hero"
      >
        <Image
          src="/images/hero-kashmir-dal-lake-shikara-winter.jpg"
          alt="Shikara on Dal Lake, Srinagar, with houseboats and snow-covered Kashmir mountains"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover object-[62%_center] lg:object-center"
        />
        {/* Soft overlay: image stays vivid, centre stays readable */}
        <div className="absolute inset-0 -z-10 bg-navy-900/45" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(11_32_56/0.55),transparent_70%)]" aria-hidden="true" />

        {/* Vertical contact bar (desktop) */}
        <ul className="absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 rounded-full border border-white/20 bg-white/10 p-2 backdrop-blur-md lg:flex">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                aria-label={s.label}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy transition hover:bg-brand hover:text-white"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>

        <div className="container-x flex flex-1 flex-col pb-6 pt-[88px] text-center text-white sm:pt-28 lg:pb-14">
          <div className="my-auto py-2 sm:py-6">
            <p className="animate-rise mx-auto hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/90 backdrop-blur sm:text-xs">
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> Srinagar, Kashmir
            </p>
            <h1 id="hero-title" className="animate-rise font-sans sm:mt-4 font-bold tracking-tight text-white">
              <span className="block text-[34px] leading-[1.1] sm:text-6xl lg:text-[64px]">
                <span className="text-brand">Kashmir</span> Tour Packages
              </span>{" "}
              <span className="mx-auto mt-2 block max-w-[24ch] text-base font-medium leading-snug text-white/95 sm:max-w-none sm:text-2xl lg:text-[28px]">
                Family, Honeymoon &amp; Group Trips from Srinagar
              </span>
            </h1>

            {/* Mobile trust line: real business facts */}
            <p className="animate-rise mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/85 sm:text-sm lg:hidden">
              <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Local Srinagar agency · Owner: {business.owner}
            </p>

            <p className="animate-rise mx-auto mt-3 hidden max-w-[34ch] sm:block text-sm leading-relaxed text-white/80 [animation-delay:80ms] sm:max-w-2xl sm:text-base">
              Customized Kashmir holiday packages to Srinagar, Gulmarg, Pahalgam &amp; Sonmarg with hotels, houseboats and private cab, planned by your local Srinagar travel agency.
            </p>
          </div>

          <div className="animate-rise mt-5 [animation-delay:160ms] sm:mt-6" id="quick-quote">
            <BookingForm />
          </div>

          {/* Desktop trust bar: real, verifiable details only (no invented ratings). */}
          <ul className="animate-rise mx-auto mt-6 hidden items-center divide-x divide-white/20 rounded-full bg-navy-900/40 px-2 py-2 ring-1 ring-white/15 backdrop-blur-md [animation-delay:220ms] lg:flex">
            {trustPoints.map(({ icon: Icon, label, href }) => {
              const inner = (
                <>
                  <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {label}
                </>
              );
              return (
                <li key={label} className="px-4 text-[13px] font-semibold text-white/95">
                  {href ? (
                    <a href={href} className="inline-flex items-center gap-2 transition hover:text-gold">{inner}</a>
                  ) : (
                    <span className="inline-flex items-center gap-2">{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

      </section>

    </>
  );
}
