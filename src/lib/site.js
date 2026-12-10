// Central business details. Edit here and every section, link and schema updates.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const business = {
  name: "Golden Bird Travels",
  owner: "Faisal Bhat",
  city: "Srinagar",
  region: "Jammu & Kashmir",
  regionSchema: "Jammu and Kashmir",
  country: "India",
  countryCode: "IN",
  addressLine: "Srinagar, Kashmir, Jammu & Kashmir, India",
  email: "bookinggoldenbirdtours@gmail.com",
  phones: [
    { display: "9419652521", e164: "+919419652521" },
    { display: "9018852521", e164: "+919018852521" },
  ],
  // Number used for WhatsApp links. Change the index if WhatsApp runs on the other number.
  whatsappIndex: 0,
  description:
    "Discover the beauty of Kashmir with customized holiday packages, comfortable stays, and memorable travel experiences.",
};

export const telHref = (i = 0) => `tel:${business.phones[i].e164}`;

export const whatsappHref = (text = "Hello Golden Bird Travels, I would like a quote for a Kashmir holiday.") =>
  `https://wa.me/${business.phones[business.whatsappIndex].e164.replace("+", "")}?text=${encodeURIComponent(text)}`;

export const mailHref = (subject = "Kashmir Holiday Enquiry") =>
  `mailto:${business.email}?subject=${encodeURIComponent(subject)}`;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Kashmir Packages", href: "#packages" },
  { label: "Destinations", href: "#popular-searches" },
  { label: "Hotels & Houseboats", href: "#stays" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];
