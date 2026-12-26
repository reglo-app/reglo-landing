const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.reglo.site";

export const LOGIN_URL = `${APP_URL}/login`;

/** Anchors of the page sections, shared by the links and the sections. */
export const SECTION_IDS = {
    simulator: "simulateur",
    benefits: "pourquoi-reglo",
    features: "solutions",
    journey: "parcours",
    support: "partenaires",
    pricing: "tarifs",
    testimonials: "avis",
    news: "ressources",
    contact: "contact",
} as const;

export const DEMO_URL = `#${SECTION_IDS.contact}`;
/** Same address as in the legal pages of the application. */
export const CONTACT_EMAIL = "contact@reglo.site";

const BOOKING_SUBJECT = "Demande de démo Réglo";
const BOOKING_BODY = [
    "Bonjour,",
    "",
    "Je souhaite réserver une démo de Réglo.",
    "",
    "Entreprise : ",
    "Nombre de salariés : ",
    "Mes disponibilités : ",
].join("\r\n");

/** E-mail already filled in: there is no booking tool yet. */
export const BOOKING_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(BOOKING_SUBJECT)}&body=${encodeURIComponent(BOOKING_BODY)}`;

/** Same for the newsletter: the visitor sends the request by e-mail. */
export function newsletterUrl(email: string) {
    const body = `Bonjour,\r\n\r\nJe souhaite recevoir la newsletter de Réglo à cette adresse : ${email}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Inscription à la newsletter Réglo")}&body=${encodeURIComponent(body)}`;
}

/** TODO: use the pages of the company once the accounts are created. */
export const SOCIAL_URLS = {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
} as const;

export const DIAGNOSTIC_URL = `#${SECTION_IDS.simulator}`;

/** Same order as the sections of the page. */
export const NAV_LINKS = [
    { label: "Pourquoi Réglo ?", href: `#${SECTION_IDS.benefits}` },
    { label: "Solutions", href: `#${SECTION_IDS.features}` },
    { label: "Partenaires", href: `#${SECTION_IDS.support}` },
    { label: "Tarifs", href: `#${SECTION_IDS.pricing}` },
    { label: "Ressources", href: `#${SECTION_IDS.news}` },
] as const;

export const FOOTER_LINKS = [
    {
        title: "Découvrir",
        links: [
            { label: "Solutions", href: `#${SECTION_IDS.features}` },
            { label: "Pourquoi Réglo ?", href: `#${SECTION_IDS.benefits}` },
            { label: "Tarifs", href: `#${SECTION_IDS.pricing}` },
            { label: "Partenaires", href: `#${SECTION_IDS.support}` },
        ],
    },
    {
        title: "Ressources",
        links: [
            { label: "Actualités", href: `#${SECTION_IDS.news}` },
            { label: "Simulateur", href: `#${SECTION_IDS.simulator}` },
            { label: "Le parcours", href: `#${SECTION_IDS.journey}` },
        ],
    },
    {
        title: "Informations légales",
        // The application already publishes these pages, without a login.
        links: [
            { label: "Mentions légales", href: `${APP_URL}/mentions-legales` },
            { label: "Confidentialité", href: `${APP_URL}/confidentialite` },
            {
                label: "Charte d’utilisation",
                href: `${APP_URL}/charte-utilisation`,
            },
        ],
    },
] as const;
