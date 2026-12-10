import { FileText, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { telHref, whatsappHref } from "@/lib/site";

export default function StickyMobileCTA({ quoteHref = "#contact" }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2.5 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-10px_30px_-12px_rgb(16_45_77/0.3)] backdrop-blur md:hidden"
      data-section="sticky-mobile-cta"
    >
      <div className="grid grid-cols-3 gap-2">
        <a href={telHref(0)} className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-navy text-[13px] font-bold text-white">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-[13px] font-bold text-white">
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
        <a href={quoteHref} className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-brand text-[13px] font-bold text-white" data-cta data-track-label="Sticky: Free Quote">
          <FileText className="h-4 w-4" aria-hidden="true" /> Free Quote
        </a>
      </div>
    </div>
  );
}
