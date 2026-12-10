import LegalPage from "@/components/LegalPage";
import { business, mailHref } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the Golden Bird Travels website and requesting Kashmir holiday quotations.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms-and-conditions">
      <p>
        These terms apply to your use of the {business.name} website. Specific booking, payment and cancellation terms for
        your holiday will be shared with you in writing along with your quotation.
      </p>
      <h2>Website information</h2>
      <p>
        Package descriptions, durations and sample routes on this website are indicative and shared to help you plan. They do
        not constitute a confirmed booking or offer. Final itineraries, accommodation, transport, inclusions and prices are
        confirmed only in your written quotation.
      </p>
      <h2>Enquiries and quotations</h2>
      <p>
        Submitting an enquiry does not create a booking. Availability of hotels, houseboats and vehicles is subject to
        confirmation at the time of booking.
      </p>
      <h2>Travel conditions</h2>
      <p>
        Travel in Kashmir can be affected by weather, road conditions and local regulations, particularly in winter.
        Sightseeing may be adjusted where conditions require it for your safety.
      </p>
      <h2>Photographs</h2>
      <p>Photographs on this website show Kashmir destinations for illustration and may not depict the exact property or vehicle booked.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={mailHref("Terms question")}>{business.email}</a>.
      </p>
    </LegalPage>
  );
}
