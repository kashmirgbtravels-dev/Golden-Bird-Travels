import Image from "next/image";

// Official Golden Bird Travels logo mark (gold bird). Source: public/brand/logo-original.png
export function BirdMark({ className = "h-10 w-10", priority = false }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt="Golden Bird Travels logo"
      width={256}
      height={256}
      sizes="64px"
      className={`object-contain ${className}`}
      {...(priority ? { preload: true } : {})}
    />
  );
}

export default function Logo({ tone = "dark", className = "", priority = false }) {
  const light = tone === "light";
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BirdMark className="h-11 w-11 shrink-0 drop-shadow-[0_2px_6px_rgb(0_0_0/0.25)] sm:h-12 sm:w-12" priority={priority} />
      <span className="flex flex-col leading-none">
        <span className={`text-[18px] font-bold tracking-tight sm:text-[20px] ${light ? "text-white" : "text-navy"}`}>
          Golden Bird
        </span>
        <span className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.32em] ${light ? "text-gold" : "text-brand"}`}>
          Travels · Kashmir
        </span>
      </span>
    </span>
  );
}
