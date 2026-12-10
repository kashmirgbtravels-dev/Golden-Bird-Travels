import { Mail, MapPin, Phone, User } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { business, mailHref, telHref, whatsappHref } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/#top" },
  { label: "Kashmir Packages", href: "/#packages" },
  { label: "Stays & Houseboats", href: "/#stays" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 pb-20 pt-10 text-sm text-white/75 md:pb-6" data-section="footer">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <a href="/#top" aria-label="Golden Bird Travels: home" className="inline-block">
            <Logo tone="light" />
          </a>
          <p className="mt-3 max-w-sm leading-relaxed">{business.description}</p>
          <div className="mt-4 flex gap-2">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Golden Bird Travels" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#25D366]">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={telHref(0)} aria-label={`Call ${business.phones[0].display}`} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand">
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a href={mailHref()} aria-label={`Email ${business.email}`} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-royal">
              <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-white">Quick Links</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-brand">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-white">Contact Details</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-center gap-3"><User className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> {business.owner}</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> Srinagar, Kashmir, India</li>
            {business.phones.map((p, i) => (
              <li key={p.e164}>
                <a href={telHref(i)} className="flex items-center gap-3 transition hover:text-brand">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={mailHref()} className="flex items-center gap-3 break-all transition hover:text-brand">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> {business.email}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-brand">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" /> WhatsApp {business.phones[business.whatsappIndex].display}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {business.name}. All rights reserved.</p>
        <p>
          Created by{" "}
          <a href="https://deenxconsultancy.com/" target="_blank" rel="noopener" className="font-semibold text-gold hover:text-brand">
            DeenX Consultancy
          </a>
        </p>
        <div className="flex gap-6">
          <a href="/privacy-policy" className="hover:text-brand">Privacy Policy</a>
          <a href="/terms-and-conditions" className="hover:text-brand">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
