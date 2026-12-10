import PackageCard from "./PackageCard";
import SectionHeading from "./SectionHeading";
import { packages } from "@/data/packages";

export default function TourPackages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="scroll-mt-20 bg-mist py-12 lg:py-16" data-section="packages">
      <div className="container-x">
        <SectionHeading
          id="packages-title"
          title="Explore Our Kashmir Tour"
          highlight="Packages"
          subtitle="Discover carefully planned Kashmir holidays for families, couples, and adventure lovers."
        />

        <div className="rail mt-8 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.id} className="rail-item">
              <PackageCard pkg={pkg} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-soft">
          All packages are customised. Final stays, transport and inclusions are confirmed in your written quotation.
        </p>
      </div>
    </section>
  );
}
