import { SERVICES, SITE_CONFIG } from "@/data/site-config";

/**
 * The business described for search engines (schema.org), using only facts already shown on the page.
 * Google no longer shows FAQ results, and ignores reviews a business publishes about itself, so neither is here.
 */
export function BusinessDetails() {
  const { url, companyName, alternateNames } = SITE_CONFIG;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: companyName,
        alternateName: alternateNames,
        url: `${url}/`,
      },
      {
        "@type": "ProfessionalService",
        name: companyName,
        alternateName: alternateNames,
        description: SITE_CONFIG.searchDescription,
        "@id": `${url}/#business`,
        url: `${url}/`,
        image: `${url}/opengraph-image.png`,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phoneHref.replace("tel:", ""),
        founder: { "@type": "Person", name: SITE_CONFIG.founder },
        address: { "@type": "PostalAddress", ...SITE_CONFIG.address },
        areaServed: [
          { "@type": "Country", name: "Philippines" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", ...SITE_CONFIG.openingHours },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title, description: service.description },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text in the data can close the script element
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
