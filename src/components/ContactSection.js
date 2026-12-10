import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";
import { BirdMark } from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { business, mailHref, telHref, whatsappHref } from "@/lib/site";

/** Clickable contact tile on the navy panel. */
function Tile({ href, external, icon, iconBg, label, value, stack = false, className = "" }) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href ? { href } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative flex min-w-0 gap-3 rounded-xl bg-white/[0.06] p-3 ring-1 ring-white/10 transition ${stack ? "flex-col items-start sm:flex-row sm:items-center" : "items-center"} ${href ? "hover:bg-white/[0.12] hover:ring-white/25" : ""} ${className}`}
    >
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white ${iconBg}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">{label}</span>
        <span className="block [overflow-wrap:anywhere] text-[13px] font-semibold text-white sm:text-sm">{value}</span>
      </span>
      {href ? <ArrowUpRight className={`h-4 w-4 shrink-0 text-white/40 transition group-hover:text-gold ${stack ? "absolute right-3 top-3 sm:static" : ""}`} aria-hidden="true" /> : null}
    </Tag>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-20 overflow-hidden py-12 lg:py-16" data-section="contact">
      <Image src="/images/contact-dal-lake-houseboats.jpg" alt="Colourful Shikaras and houseboats lined up on Dal Lake, Srinagar" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy-900/85" aria-hidden="true" />

      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="contact-title" className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-[34px]">
            Let&apos;s Plan Your <span className="text-brand">Kashmir Holiday</span>
          </h2>
          <p className="mt-2 text-sm text-white/75 sm:text-base">Call, WhatsApp or send an enquiry. Our Srinagar team will plan it for you.</p>
        </Reveal>

        <Reveal delay={0.08} className="-mx-5 mt-8 grid max-w-6xl grid-cols-1 overflow-hidden rounded-none bg-white sm:mx-auto sm:rounded-3xl shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Contact panel */}
          <div className="relative order-2 min-w-0 overflow-hidden bg-gradient-to-br from-royal to-navy p-6 sm:p-8 lg:order-1">
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <BirdMark className="h-14 w-14 drop-shadow-[0_2px_8px_rgb(0_0_0/0.3)]" />
                <div>
                  <p className="text-lg font-bold text-white">{business.name}</p>
                  <p className="text-sm text-white/70">Owner: {business.owner}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 lg:grid-cols-1">
                <Tile stack href={whatsappHref()} external icon={<WhatsAppIcon className="h-5 w-5" />} iconBg="bg-[#25D366]" label="WhatsApp" value="Chat with us" />
                {business.phones.map((p, i) => (
                  <Tile stack key={p.e164} href={telHref(i)} icon={<Phone className="h-[18px] w-[18px]" aria-hidden="true" />} iconBg="bg-brand" label={i === 0 ? "Call us" : "Alternate"} value={p.display} />
                ))}
                <Tile stack icon={<MapPin className="h-[18px] w-[18px]" aria-hidden="true" />} iconBg="bg-white/15" label="Location" value="Srinagar, J&K" />
                <Tile href={mailHref()} icon={<Mail className="h-[18px] w-[18px]" aria-hidden="true" />} iconBg="bg-royal ring-1 ring-white/20" label="Email" value={<>{business.email.split("@")[0]}<wbr />@{business.email.split("@")[1]}</>} className="col-span-2 lg:col-span-1" />
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="order-1 min-w-0 px-5 py-6 sm:p-8 lg:order-2">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
