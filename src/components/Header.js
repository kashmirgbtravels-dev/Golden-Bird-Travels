"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import ContactMenu from "./ContactMenu";
import WhatsAppIcon from "./WhatsAppIcon";
import { navLinks, telHref, whatsappHref, business } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      data-section="header"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid ? "bg-white/95 shadow-[0_1px_0_rgb(16_45_77/0.06),0_10px_30px_-18px_rgb(16_45_77/0.35)] backdrop-blur-md" : "bg-gradient-to-b from-navy-900/60 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <a href="#top" aria-label="Golden Bird Travels: home" onClick={() => setOpen(false)}>
          <Logo tone={solid ? "dark" : "light"} priority />
        </a>

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`rounded-full px-3 py-2 text-[14px] font-semibold transition ${
                    solid ? "text-ink hover:bg-mist hover:text-royal" : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ContactMenu className="hidden sm:block" />
          <a
            href={telHref(0)}
            aria-label={`Call ${business.phones[0].display}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white sm:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-full transition xl:hidden ${
              solid ? "bg-mist text-navy hover:bg-slate-200" : "bg-white/15 text-white hover:bg-white/25"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-72px)] overflow-y-auto border-t border-slate-100 bg-white xl:hidden lg:h-[calc(100svh-80px)]"
      >
        <nav aria-label="Mobile navigation" className="container-x py-4">
          <ul className="divide-y divide-slate-100">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-base font-semibold text-navy">
                  {l.label}
                  <span className="text-brand" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2" data-section="mobile-menu">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
            </a>
            <a href={telHref(0)} className="btn-navy">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {business.phones[0].display}
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary sm:col-span-2" data-cta>
              Get Free Quote
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
