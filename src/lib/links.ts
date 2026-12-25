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
    news: "ressources",
    contact: "contact",
} as const;

export const DEMO_URL = `#${SECTION_IDS.contact}`;
export const DIAGNOSTIC_URL = `#${SECTION_IDS.simulator}`;

export const NAV_LINKS = [
    { label: "Tarifs", href: `#${SECTION_IDS.pricing}` },
    { label: "Partenaires", href: `#${SECTION_IDS.support}` },
    { label: "Pourquoi Réglo ?", href: `#${SECTION_IDS.benefits}` },
    { label: "Solutions", href: `#${SECTION_IDS.features}` },
    { label: "Ressources", href: `#${SECTION_IDS.news}` },
] as const;
