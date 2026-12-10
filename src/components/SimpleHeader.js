import { ArrowLeft } from "lucide-react";
import Logo from "./Logo";

/** Minimal header for secondary pages (thank-you, legal). */
export default function SimpleHeader() {
  return (
    <header className="border-b border-slate-100 bg-white" data-section="header">
      <div className="container-x flex h-20 items-center justify-between">
        <a href="/" aria-label="Golden Bird Travels: home"><Logo /></a>
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </a>
      </div>
    </header>
  );
}
