import SectionHeading from "./SectionHeading";
import StayCard from "./StayCard";
import { stays } from "@/data/stays";

export default function VerifiedStays() {
  return (
    <section id="stays" aria-labelledby="stays-title" className="scroll-mt-20 bg-white py-12 lg:py-16" data-section="stays">
      <div className="container-x">
        <SectionHeading
          id="stays-title"
          title="Verified Stays &"
          highlight="Houseboats"
          subtitle="Enjoy comfortable accommodations and memorable stays in the beautiful Kashmir Valley."
        />
        <div className="rail mt-8 md:grid-cols-4 md:gap-5">
          {stays.map((s) => (
            <div key={s.id} className="rail-item">
              <StayCard stay={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
