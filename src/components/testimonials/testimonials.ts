import { type StaticImageData } from "next/image";

import etienneMartin from "@/assets/benefits/etienne-martin-avatar.webp";
import jeanDupont from "@/assets/benefits/jean-dupont-avatar.webp";
import printDirector from "@/assets/testimonials/print-director.webp";
import qualityManager from "@/assets/testimonials/quality-manager.webp";
import siteDirector from "@/assets/testimonials/site-director.webp";
import type { Domain } from "@/lib/domains";

export type Testimonial = {
    quote: string;
    job: string;
    sector: string;
    photo: StaticImageData;
    /** Gives its colour to the card. */
    domain: Domain["key"];
};

/**
 * TODO: SAMPLES, not real customers. Before the site goes online, replace them
 * with the words and the photos of the pilot companies, with their written
 * agreement: showing invented reviews as real ones is illegal.
 *
 * The fan shows five of them at once: with fewer, a face appears twice.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
    {
        quote: "Avant, je cherchais mes documents dans quatre dossiers. Le jour de l’audit, tout était au même endroit.",
        job: "Responsable qualité",
        sector: "Agroalimentaire",
        photo: qualityManager,
        domain: "quality",
    },
    {
        quote: "Un ouvrier scanne le QR code, décrit le problème, et je le vois tout de suite. On règle les dangers plus vite.",
        job: "Conducteur de travaux",
        sector: "Bâtiment",
        photo: jeanDupont,
        domain: "safety",
    },
    {
        quote: "Les déchets, l’eau, l’énergie : on savait qu’il fallait s’en occuper. Le diagnostic nous a dit par où commencer.",
        job: "Dirigeant",
        sector: "Imprimerie",
        photo: printDirector,
        domain: "environment",
    },
    {
        quote: "Chaque action a un responsable et une échéance. Je ne relance plus personne par e-mail.",
        job: "Directeur de site",
        sector: "Logistique",
        photo: siteDirector,
        domain: "safety",
    },
    {
        quote: "Nous n’avons pas de service QHSE. L’expert est venu sur place et nous a aidés à démarrer.",
        job: "Président",
        sector: "Concession automobile",
        photo: etienneMartin,
        domain: "hygiene",
    },
];
