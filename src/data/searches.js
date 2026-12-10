// Popular Kashmir tour searches, shown as one inline line of links at the bottom of the page.
// Competitor brand-name keywords (other agencies / OTAs) are intentionally left out.
// Every href points to a real anchor on the landing page.
const keywords = [
  "Kashmir Tour Operators",
  "Jammu Kashmir Holiday Package",
  "Srinagar Tour Packages 4N 5D",
  "3 Nights 4 Days Kashmir Package",
  "Kashmir Itinerary 10 Days",
  "Kashmir Trip Price",
  "Tour Operators in Srinagar Kashmir",
  "Jammu Kashmir Tour Package Price",
  "Kashmir Vacation",
  "Best Tours and Travels for Kashmir",
  "Full Kashmir Tour Package",
  "Kashmir Trip in December",
  "Kashmir Land Package",
  "Kashmir Package from Katra",
  "Kashmir 4 Nights 5 Days Package",
  "Kashmir 5 Days Package",
  "Holiday Packages Kashmir Srinagar",
  "Kashmir with Vaishno Devi Package",
  "Package to Kashmir",
  "Srinagar to Srinagar Package Tour",
  "Travel Agency in Kashmir",
  "Jammu and Kashmir Travel Package",
  "Vaishno Devi Srinagar Tour Package",
  "J&K Tour Packages",
  "Jammu Kashmir Tour Plan",
  "Kashmir Tour and Travels Srinagar",
  "Kashmir Tour Packages in December",
  "Best Itinerary for Kashmir",
  "Kashmir Winter Tour Packages",
  "Srinagar 4 Nights 5 Days Package",
  "Travel to Kashmir India",
  "Srinagar Local Sightseeing Itinerary",
  "Trip to Kashmir Cost",
  "Kashmir 6 Nights 7 Days Package",
  "Kashmir Tour Price",
  "Srinagar Sightseeing Packages",
  "Gulmarg Tour",
  "Kashmir Tour Travels",
  "3 Nights 4 Days Srinagar Package",
  "Jammu Kashmir Couple Tour Packages",
  "Gulmarg Kashmir Tour Package",
  "Kashmir Tour Operators in Srinagar",
  "Jammu and Kashmir Trip Plan",
  "Gulmarg Tour Packages for Couple",
  "Kashmir Budget Tour Packages",
  "Gulmarg Trip Plan",
  "Kashmir Tour Package 10 Nights 11 Days",
  "Kashmir Travel Itinerary",
  "Srinagar Itinerary 4 Nights",
  "Kashmir Winter Packages",
  "Gulmarg Trip Package",
  "Kashmir Tour from Jammu",
  "Jammu Kashmir Tour and Travels",
  "Srinagar Family Tour Packages",
  "Kashmir Solo Trip",
  "Kashmir Hotel Packages",
  "Srinagar Packages for 2 Days",
  "Kashmir Luxury Packages",
  "5N 6D Kashmir Package",
  "Cheapest Tour Packages for Kashmir from Jammu",
  "Jammu Kashmir Family Tour Packages",
  "Tour Packages from Katra to Kashmir",
  "Kashmir Tours and Travels Packages",
  "Jammu Kashmir Package Tour Cost",
  "Kashmir Tour Package 6 Nights 7 Days",
  "Srinagar Local Tour Package",
  "Kashmir 7 Days Package",
  "Srinagar Trip Cost",
  "Best Tour Operators in Jammu and Kashmir",
  "Srinagar Gulmarg Sonmarg Pahalgam Tour",
  "Vaishno Devi Jammu & Kashmir Tour Package",
  "Kashmir Package Itinerary",
  "Kashmir Vacation Packages",
  "Tour Packages of Kashmir with Prices",
  "Kashmir Package 3N 4D",
];

function hrefFor(label) {
  const k = label.toLowerCase();
  if (k.includes("couple")) return "#pkg-couple";
  if (k.includes("family")) return "#pkg-family";
  if (k.includes("winter") || k.includes("december")) return "#pkg-winter";
  if (k.includes("budget") || k.includes("cheapest")) return "#pkg-budget";
  if (k.includes("luxury")) return "#pkg-luxury";
  if (k.includes("hotel")) return "#stays";
  if (k.includes("operator") || k.includes("agency") || k.includes("travels")) return "#contact";
  return "#packages";
}

export const searchLinks = keywords.map((label) => ({ label, href: hrefFor(label) }));
