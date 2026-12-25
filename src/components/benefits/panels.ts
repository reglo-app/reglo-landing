import { type StaticImageData } from "next/image";

import etienneMartin from "@/assets/benefits/etienne-martin.webp";
import etienneMartinAvatar from "@/assets/benefits/etienne-martin-avatar.webp";
import jeanDupont from "@/assets/benefits/jean-dupont.webp";
import jeanDupontAvatar from "@/assets/benefits/jean-dupont-avatar.webp";
import { DEMO_URL, SECTION_IDS } from "@/lib/links";

export type Panel = {
    key: "support" | "documents" | "time";
    title: string;
    person?: { name: string; job: string };
    /** Portrait when the panel is open, face when it is closed. */
    photo?: {
        portrait: StaticImageData;
        avatar: StaticImageData;
        /** Size and place of the portrait: stacked, tablet, side by side. */
        portraitClass: string;
    };
    text: string;
    action: { label: string; href: string };
    colorClass: string;
};

export const PANELS: readonly Panel[] = [
    {
        key: "support",
        title: "«\u00a0J’ai besoin d’un vrai accompagnement\u00a0»",
        person: {
            name: "Etienne Martin",
            job: "Président d’une concession automobile",
        },
        photo: {
            portrait: etienneMartin,
            avatar: etienneMartinAvatar,
            portraitClass:
                "h-[17rem] -right-px md:right-16 md:h-[92%] xl:-right-px xl:h-[83%]",
        },
        text: "Nos experts viennent dans votre entreprise, font l’état des lieux avec vos équipes et vous aident à déployer Réglo.",
        action: { label: "Parler à un expert", href: DEMO_URL },
        colorClass: "bg-green-200",
    },
    {
        key: "documents",
        title: "«\u00a0Je passe des heures à classer mes documents\u00a0»",
        person: {
            name: "Jean Dupont",
            job: "Conducteur de travaux, référent HSE",
        },
        photo: {
            portrait: jeanDupont,
            avatar: jeanDupontAvatar,
            portraitClass:
                "h-[15.5rem] right-[18%] md:right-20 md:h-[88%] xl:right-6 xl:h-[76%]",
        },
        text: "Vos justificatifs sont réunis au même endroit, rangés par domaine. Le dossier à remettre à l’auditeur se télécharge en un clic.",
        action: {
            label: "Découvrir les justificatifs",
            href: `#${SECTION_IDS.features}`,
        },
        colorClass: "bg-brand-blue",
    },
    {
        key: "time",
        title: "Valorisez votre entreprise",
        text: "Un rapport clair à montrer à vos clients et à vos auditeurs, sans repasser par Excel.",
        action: { label: "Demander une démo", href: DEMO_URL },
        colorClass: "bg-brand-yellow",
    },
];
