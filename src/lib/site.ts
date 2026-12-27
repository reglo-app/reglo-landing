import { CONTACT_EMAIL, SOCIAL_URLS } from "@/lib/links";

/** Public address of this site, without a slash at the end. */
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://reglo.site"
).replace(/\/$/, "");

export const SITE_NAME = "Réglo";
export const SITE_TITLE = "Réglo - La plateforme qui simplifie votre QHSE";
export const SITE_DESCRIPTION =
    "Réglo réunit diagnostic, plan d’actions, preuves et formations sur une seule plateforme pour vos objectifs Qualité, Hygiène-Santé, Sécurité et Environnement.";

/**
 * Description of the company for the search engines (schema.org). Only facts
 * shown on the page: no reviews, they are samples for now.
 */
export const STRUCTURED_DATA = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
            logo: `${SITE_URL}/icon.png`,
            email: CONTACT_EMAIL,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Angers",
                addressCountry: "FR",
            },
            sameAs: Object.values(SOCIAL_URLS),
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            inLanguage: "fr-FR",
            publisher: { "@id": `${SITE_URL}/#organization` },
        },
    ],
};
