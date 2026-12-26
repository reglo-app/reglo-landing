import type { Domain } from "@/lib/domains";

export type Testimonial = {
    quote: string;
    job: string;
    sector: string;
    domain: Domain["key"];
};

/**
 * SAMPLES, not real customers: no name, no company, and a line of the section
 * says so. Replace them with the words of the pilot companies, with their
 * written agreement, then remove that line.
 *
 * The fan needs at least seven of them (see `testimonial-fan.tsx`).
 */
export const TESTIMONIALS: readonly Testimonial[] = [
    {
        quote: "Avant, je cherchais mes documents dans quatre dossiers. Le jour de l’audit, tout était au même endroit.",
        job: "Responsable qualité",
        sector: "Agroalimentaire",
        domain: "quality",
    },
    {
        quote: "Un ouvrier scanne le QR code, décrit le problème, et je le vois tout de suite. On règle les dangers plus vite.",
        job: "Conducteur de travaux",
        sector: "Bâtiment",
        domain: "safety",
    },
    {
        quote: "Les déchets, l’eau, l’énergie : on savait qu’il fallait s’en occuper. Le diagnostic nous a dit par où commencer.",
        job: "Dirigeante",
        sector: "Imprimerie",
        domain: "environment",
    },
    {
        quote: "Chaque action a un responsable et une échéance. Je ne relance plus personne par e-mail.",
        job: "Cheffe d’atelier",
        sector: "Métallurgie",
        domain: "hygiene",
    },
    {
        quote: "J’ouvre le tableau de bord en réunion et tout le monde comprend où on en est.",
        job: "Directeur de site",
        sector: "Logistique",
        domain: "quality",
    },
    {
        quote: "Nous n’avons pas de service QHSE. L’expert est venu sur place et nous a aidés à démarrer.",
        job: "Gérante",
        sector: "Garage automobile",
        domain: "safety",
    },
    {
        quote: "Quand un texte officiel change, je suis prévenue et je sais ce que nous devons faire.",
        job: "Référente HSE",
        sector: "Chimie",
        domain: "environment",
    },
];
