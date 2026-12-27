import { type ComponentType } from "react";
import { type StaticImageData } from "next/image";
import { News01Icon, PlayIcon } from "@hugeicons/core-free-icons";

import regloFilm from "@/assets/blog/reglo-film.webp";
import riskAssessment from "@/assets/blog/risk-assessment.webp";
import { DayWithJean } from "@/components/blog/content/day-with-jean";
import { RiskDocumentUpdate } from "@/components/blog/content/risk-document-update";
import { type IconSvg } from "@/components/ui/icon";

export type PostMedia =
    | { kind: "image"; image: StaticImageData; alt: string }
    | {
          kind: "video";
          youtubeId: string;
          title: string;
          /** Shown until the video is started. */
          image: StaticImageData;
          caption: string;
      };

export type Post = {
    slug: string;
    /** Label of the badge: article, interview... */
    type: string;
    icon: IconSvg;
    title: string;
    /** For the search engines and the shared links. */
    description: string;
    /** Day of publication, as YYYY-MM-DD. */
    date: string;
    media: PostMedia;
    Content: ComponentType;
};

export const INTERVIEW_POST: Post = {
    slug: "journee-avec-jean-referent-hse",
    type: "Interview",
    icon: PlayIcon,
    title: "Une journée avec Jean, référent HSE sur les chantiers",
    description:
        "Conducteur de travaux et référent HSE, Jean raconte sa journée : l’accueil sur le chantier, les imprévus, les papiers et la préparation d’un audit.",
    date: "2026-12-23",
    media: {
        kind: "video",
        youtubeId: "ESXjOm62K1A",
        title: "Réglo, la solution qui simplifie votre gestion QHSE",
        image: regloFilm,
        caption:
            "Réglo présenté en une minute. La vidéo est chargée depuis YouTube quand vous la lancez.",
    },
    Content: DayWithJean,
};

export const ARTICLE_POST: Post = {
    slug: "document-unique-quand-le-mettre-a-jour",
    type: "Article",
    icon: News01Icon,
    title: "Document\u00a0unique\u00a0: quand\u00a0le\u00a0mettre à\u00a0jour\u00a0?",
    description:
        "Une fois par an, après un changement important ou dès qu’un nouveau risque apparaît : les règles de mise à jour du document unique, selon votre effectif.",
    date: "2026-12-27",
    media: {
        kind: "image",
        image: riskAssessment,
        alt: "Une personne en tenue de chantier orange remplit une grille d’évaluation des risques, du vert au rouge.",
    },
    Content: RiskDocumentUpdate,
};

/** Every published post: add the next ones here. */
export const POSTS: readonly Post[] = [ARTICLE_POST, INTERVIEW_POST];

export const postPath = ({ slug }: Post) => `/blog/${slug}`;

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeZone: "UTC",
});

export const formatPostDate = (date: string) =>
    DATE_FORMAT.format(new Date(date));
