import Image from "next/image";
import { BedDouble, CalendarDays, Car, MapPin } from "lucide-react";
import EnquireButton from "./EnquireButton";

export default function PackageCard({ pkg }) {
  const features = [
    { icon: BedDouble, label: pkg.stayShort, title: pkg.stay },
    { icon: Car, label: pkg.transportShort, title: pkg.transport },
    { icon: MapPin, label: "Sightseeing", title: pkg.sightseeing },
  ];
  return (
    <article
      id={pkg.id}
      aria-labelledby={`${pkg.id}-title`}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[2/1] overflow-hidden sm:aspect-video">
        <Image src={pkg.image} alt={pkg.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 88vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">{pkg.tag}</span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" /> {pkg.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 id={`${pkg.id}-title`} className="text-[17px] font-bold leading-snug">{pkg.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">{pkg.overview}</p>
        <p className="mt-2 flex items-start gap-1.5 text-[12px] leading-snug text-navy">
          <MapPin className="mt-px h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          <span className="line-clamp-1 sm:line-clamp-none">
            <span className="font-semibold">Covers:</span> {pkg.sightseeing}
          </span>
        </p>

        <ul className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-mist px-1.5 py-2 text-center">
          {features.map(({ icon: Icon, label, title }) => (
            <li key={label} title={title} className="flex flex-col items-center gap-1 text-[11px] font-semibold leading-tight text-navy">
              <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-3 sm:pt-4" />
        <div className="flex items-center justify-between gap-2 border-t border-slate-900/5 pt-3 sm:pt-4">
          {pkg.price ? (
            <p className="whitespace-nowrap leading-tight">
              <span className="block text-[11px] text-ink-soft">Starting from</span>
              <span className="font-sans text-xl font-extrabold text-brand">{pkg.price}</span>
              <span className="text-xs font-medium text-ink-soft"> {pkg.priceNote || "per person"}</span>
            </p>
          ) : (
            <p className="leading-tight">
              <span className="block text-[11px] text-ink-soft">Price</span>
              <span className="text-sm font-bold text-navy">On request</span>
            </p>
          )}
          <EnquireButton topic={pkg.title} srContext={pkg.title} className="btn-primary shrink-0 whitespace-nowrap px-4 py-2 text-[13px]" />
        </div>
      </div>
    </article>
  );
}
