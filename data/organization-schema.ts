import { companyProfile, getCompanySameAs } from "./company"
import { tours } from "./promotions"
import { absoluteUrl, siteConfig, siteUrl } from "./site"

/** Mismo @id en todas las páginas para que Google sepa que es una sola empresa. */
export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`

/** Referencia corta a la empresa, para "provider", "author" o "publisher". */
export const organizationReference = {
    "@type": "TravelAgency",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
}

export function getOrganizationSchema() {
    const tourPrices = tours.map((tour) => tour.price)
    const sameAs = getCompanySameAs()

    return {
        "@type": "TravelAgency",
        "@id": organizationId,
        name: companyProfile.brandName,
        alternateName: ["Avis Tours Puerto Pizarro", "Avis Tours Tumbes"],
        legalName: companyProfile.legalName,
        taxID: companyProfile.ruc,
        description: siteConfig.description,
        url: siteConfig.url,
        logo: absoluteUrl("/logo_avistours.png"),
        image: absoluteUrl("/images-optimized/hero/bg_inicio2.webp"),
        telephone: companyProfile.phone,
        email: companyProfile.email,
        priceRange: `S/ ${Math.min(...tourPrices)} - S/ ${Math.max(...tourPrices)}`,
        currenciesAccepted: "PEN",
        address: {
            "@type": "PostalAddress",
            streetAddress: companyProfile.streetAddress,
            addressLocality: companyProfile.locality,
            addressRegion: companyProfile.region,
            addressCountry: companyProfile.country,
        },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "08:00",
            closes: "17:30",
        },
        areaServed: companyProfile.serviceArea,
        ...(sameAs.length > 0 ? { sameAs } : {}),
    }
}
