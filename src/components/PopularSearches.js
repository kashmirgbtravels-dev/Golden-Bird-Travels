"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { searchLinks } from "@/data/searches";

export default function PopularSearches() {
  const [open, setOpen] = useState(false);

  return (
    <section id="popular-searches" aria-labelledby="searches-title" className="scroll-mt-20 bg-white py-10 lg:py-12" data-section="popular-searches">
      <div className="container-x">
        <div className="rounded-2xl bg-mist p-5 ring-1 ring-slate-900/5 sm:p-8">
          <h2 id="searches-title" className="text-center text-xl font-bold sm:text-2xl">
            Popular Kashmir Tour Searches &amp; <span className="text-brand">Holiday Packages</span>
          </h2>
          <nav aria-label="Popular Kashmir tour searches" className="relative mt-5">
            {/* All links stay in the page; on mobile the list is collapsed to a few lines until expanded. */}
            <div id="searches-list" className={`overflow-hidden transition-[max-height] duration-500 sm:max-h-none ${open ? "max-h-[3000px]" : "max-h-[232px]"}`}>
              <p className="flex flex-wrap justify-center text-[12px] leading-7 text-ink-soft sm:text-[13px]">
                {searchLinks.map((l, i) => (
                  <span key={l.label}>
                    <a href={l.href} className="whitespace-nowrap transition hover:text-brand hover:underline">
                      {l.label}
                    </a>
                    {i < searchLinks.length - 1 ? <span className="mx-2 text-brand/50" aria-hidden="true">|</span> : null}
                  </span>
                ))}
              </p>
            </div>
            {!open ? <div className="pointer-events-none absolute inset-x-0 bottom-12 h-16 bg-gradient-to-t from-mist to-transparent sm:hidden" aria-hidden="true" /> : null}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="searches-list"
              className="mx-auto mt-3 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-navy ring-1 ring-slate-900/10 transition hover:text-brand sm:hidden"
            >
              {open ? "Show less" : `View all ${searchLinks.length} searches`}
              <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
