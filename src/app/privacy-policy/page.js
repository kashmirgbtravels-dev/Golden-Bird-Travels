import LegalPage from "@/components/LegalPage";
import { business, mailHref } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Golden Bird Travels collects and uses the information you share when enquiring about a Kashmir holiday.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy">
      <p>
        This policy explains how {business.name} (&quot;we&quot;, &quot;us&quot;), based in {business.addressLine}, handles the
        information you share with us through this website.
      </p>
      <h2>Information we collect</h2>
      <p>When you submit an enquiry form we collect the details you enter, such as:</p>
      <ul>
        <li>your name, phone number and (optionally) email address;</li>
        <li>your travel dates or month, number of travellers, preferred destination and message.</li>
      </ul>
      <p>
        If analytics or advertising tags are enabled on this website (for example Google Tag Manager or Google Ads), they may
        collect information such as pages visited, the device and browser used, and interactions like button clicks, using
        cookies or similar technologies.
      </p>
      <h2>How we use your information</h2>
      <ul>
        <li>to respond to your enquiry and prepare a suggested itinerary and quotation;</li>
        <li>to contact you by phone, WhatsApp or email about your enquiry and booking;</li>
        <li>to understand how visitors use our website and measure our advertising.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>
        To arrange your holiday we may need to share relevant details with service providers such as hotels, houseboats and
        transport operators, only to the extent needed for your booking.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the information you shared by emailing{" "}
        <a href={mailHref("Privacy request")}>{business.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        For any privacy questions, contact {business.name} at <a href={mailHref("Privacy question")}>{business.email}</a> or call{" "}
        {business.phones[0].display}.
      </p>
    </LegalPage>
  );
}
