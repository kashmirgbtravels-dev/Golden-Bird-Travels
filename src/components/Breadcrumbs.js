import { ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbSchema } from "./StructuredData";

export default function Breadcrumbs({ items }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {i < items.length - 1 ? (
                <a href={it.path} className="hover:text-brand">{it.name}</a>
              ) : (
                <span aria-current="page" className="font-semibold text-navy">{it.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
