import Image from "next/image";
import EnquireButton from "./EnquireButton";

export default function StayCard({ stay }) {
  return (
    <article id={stay.id} aria-labelledby={`${stay.id}-title`} className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[16/10]">
        <Image src={stay.image} alt={stay.alt} fill sizes="(min-width: 1280px) 300px, (min-width: 768px) 25vw, 88vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 id={`${stay.id}-title`} className="text-base font-bold leading-snug">{stay.title}</h3>
        <p className="mt-1 line-clamp-1 text-[13px] text-ink-soft">{stay.text}</p>
        <EnquireButton
          topic={stay.title}
          srContext={stay.title}
          className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-bold text-brand hover:text-brand-600"
        />
      </div>
    </article>
  );
}
