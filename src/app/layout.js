import { Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_URL, business } from "@/lib/site";
import ClickTracker from "@/components/ClickTracker";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const title = "Kashmir Tour Packages | Golden Bird Travels, Srinagar";
const description =
  "Kashmir tour packages by Golden Bird Travels, Srinagar. Family, honeymoon & group trips to Gulmarg, Pahalgam & Sonmarg with hotels and houseboats. Free quote.";

const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${business.name}` },
  description,
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  category: "travel",
  ...(GOOGLE_VERIFICATION ? { verification: { google: GOOGLE_VERIFICATION } } : {}),
  other: {
    "geo.region": "IN-JK",
    "geo.placename": "Srinagar, Kashmir",
  },
  keywords: [
    "Kashmir Tour Packages",
    "Best Kashmir Tour Packages",
    "Kashmir Holiday Packages",
    "Kashmir Honeymoon Packages",
    "Kashmir Family Tour Packages",
    "Srinagar Tour Packages",
    "Gulmarg Tour Packages",
    "Pahalgam Tour Packages",
    "Sonmarg Tour Packages",
  ],
  alternates: { canonical: "/" },
  applicationName: business.name,
  openGraph: {
    type: "website",
    url: "/",
    siteName: business.name,
    title,
    description,
    locale: "en_IN",
    images: [
      {
        url: "/images/og-golden-bird-travels.jpg",
        width: 1200,
        height: 630,
        alt: "Shikaras on Dal Lake, Srinagar, with the Zabarwan mountains: Golden Bird Travels Kashmir tours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-golden-bird-travels.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#102D4D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <head>
        {GTM_ID ? (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        ) : null}
      </head>
      <body id="top">
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        <ClickTracker />
        {children}
      </body>
    </html>
  );
}
