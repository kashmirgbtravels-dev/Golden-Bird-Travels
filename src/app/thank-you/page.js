import { CheckCircle2, Phone } from "lucide-react";
import SimpleHeader from "@/components/SimpleHeader";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { business, telHref, whatsappHref } from "@/lib/site";

export const metadata = {
  title: "Thank You for Your Enquiry",
  description: "Your Kashmir holiday enquiry has been received by Golden Bird Travels.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <>
      <SimpleHeader />
      <main id="main" className="bg-mist">
        <section className="container-x flex min-h-[70vh] items-center justify-center py-20">
          <div className="max-w-xl rounded-3xl bg-white p-8 text-center shadow-card sm:p-12">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-2xl font-bold sm:text-4xl">Thank You! Your Enquiry Has Been Received</h1>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Our team at {business.name} will review your requirements and get in touch with you to plan your Kashmir holiday.
              For a faster response, you are welcome to call or message us on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row" data-section="thank-you">
              <a href={whatsappHref("Hello Golden Bird Travels, I have just sent an enquiry on your website.")} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
              </a>
              <a href={telHref(0)} className="btn-navy">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {business.phones[0].display}
              </a>
            </div>
            <a href="/" className="mt-6 inline-block text-sm font-semibold text-brand hover:text-brand-600">← Back to Kashmir packages</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
