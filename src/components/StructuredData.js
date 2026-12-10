import { SITE_URL, business } from "@/lib/site";
import { faqs } from "@/data/faqs";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const travelAgencySchema = () => ({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: business.name,
  description: business.description,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-mark.png`,
  image: `${SITE_URL}/images/og-golden-bird-travels.jpg`,
  founder: { "@type": "Person", name: business.owner },
  email: business.email,
  telephone: business.phones.map((p) => p.e164),
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.regionSchema,
    addressCountry: business.countryCode,
  },
  areaServed: { "@type": "Place", name: "Kashmir, Jammu and Kashmir, India" },
  contactPoint: business.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.e164,
    contactType: "reservations",
    areaServed: "IN",
  })),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: business.name,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
});

export const faqSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});
