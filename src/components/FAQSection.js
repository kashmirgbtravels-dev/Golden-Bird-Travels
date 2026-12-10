"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { faqs } from "@/data/faqs";

function FAQItem({ item, open, onToggle }) {
  const id = useId();
  return (
    <div className={`rounded-xl border bg-white transition ${open ? "border-brand/40 shadow-card" : "border-slate-200/80"}`}>
      <h3 className="font-sans text-sm">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-bold text-navy"
        >
          {item.q}
          <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition ${open ? "rotate-45 bg-brand text-white" : "bg-mist text-navy"}`}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="px-4 pb-4 text-[13px] leading-relaxed text-ink-soft">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [open, setOpen] = useState(-1);
  const half = Math.ceil(faqs.length / 2);
  const cols = [faqs.slice(0, half), faqs.slice(half)];
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="scroll-mt-20 bg-white py-12 lg:py-16" data-section="faqs">
      <div className="container-x">
        <SectionHeading
          id="faqs-title"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Important details about Kashmir holidays, weather, travel, and package bookings."
        />
        <div className="mt-8 grid items-start gap-3 lg:grid-cols-2 lg:gap-4">
          {cols.map((col, c) => (
            <div key={c} className="space-y-3">
              {col.map((f, i) => {
                const idx = c * half + i;
                return <FAQItem key={f.q} item={f} open={open === idx} onToggle={() => setOpen(open === idx ? -1 : idx)} />;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
