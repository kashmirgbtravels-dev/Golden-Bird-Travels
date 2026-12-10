import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TourPackages from "@/components/TourPackages";
import VerifiedStays from "@/components/VerifiedStays";
import HowItWorks from "@/components/HowItWorks";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import PopularSearches from "@/components/PopularSearches";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import EnquiryModal from "@/components/EnquiryModal";
import { JsonLd, faqSchema, travelAgencySchema, websiteSchema } from "@/components/StructuredData";

export default function HomePage() {
  return (
    <>
      <JsonLd data={travelAgencySchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={faqSchema()} />
      <Header />
      <main id="main">
        <HeroSection />
        <TourPackages />
        <VerifiedStays />
        <HowItWorks />
        <FAQSection />
        <ContactSection />
        <PopularSearches />
      </main>
      <Footer />
      <StickyMobileCTA />
      <EnquiryModal />
    </>
  );
}
