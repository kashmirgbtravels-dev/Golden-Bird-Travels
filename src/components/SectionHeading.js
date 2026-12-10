import Reveal from "./Reveal";

/** Title with an optional orange-highlighted phrase, e.g. title="Kashmir Tour" highlight="Packages". */
export default function SectionHeading({ title, highlight, subtitle, id, tone = "dark", className = "" }) {
  const light = tone === "light";
  return (
    <Reveal className={`mx-auto max-w-2xl text-center ${className}`}>
      <h2 id={id} className={`text-2xl font-bold leading-tight sm:text-3xl lg:text-[34px] ${light ? "text-white" : ""}`}>
        {title} {highlight ? <span className="text-brand">{highlight}</span> : null}
      </h2>
      {subtitle ? (
        <p className={`mt-2 text-sm leading-relaxed sm:text-base ${light ? "text-white/75" : "text-ink-soft"}`}>{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
