import { CalendarCheck, MessageSquareText, Route } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  { icon: MessageSquareText, title: "Send Your Enquiry", text: "Tell us your travel dates, destination, and preferences." },
  { icon: Route, title: "Get Your Customized Package", text: "Our team will help you with a suitable itinerary and quotation." },
  { icon: CalendarCheck, title: "Confirm Your Holiday", text: "Finalize your travel arrangements and get ready to explore Kashmir." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20 bg-mist py-12 lg:py-16" data-section="how-it-works">
      <div className="container-x">
        <SectionHeading id="how-title" title="Your Kashmir Holiday," highlight="Made Simple" />

        <div className="relative mt-8">
          <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden border-t-2 border-dashed border-brand/40 md:block" aria-hidden="true" />
          <ol className="relative grid gap-4 md:grid-cols-3 md:gap-6">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.1} className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-card md:flex-col md:items-center md:bg-transparent md:p-0 md:text-center md:shadow-none">
                <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_6px_var(--color-mist)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold">{i + 1}</span>
                </span>
                <div>
                  <h3 className="text-base font-bold sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft md:mx-auto md:max-w-xs">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
