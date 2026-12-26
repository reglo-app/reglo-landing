import {
    Download01Icon,
    News01Icon,
    PlayIcon,
} from "@hugeicons/core-free-icons";

import { type IconSvg } from "@/components/ui/icon";
import { CONTACT_URL } from "@/lib/links";

export type NewsItem = {
    type: string;
    icon: IconSvg;
    title: string;
    action: { label: string; href: string };
};

/**
 * Provisional titles. The interview, the guide and the article do not exist
 * yet: until they do, their links lead to the footer.
 */
export const INTERVIEW: NewsItem = {
    type: "Interview",
    icon: PlayIcon,
    title: "Une journée avec Jean, référent HSE sur les chantiers",
    action: { label: "Voir l’interview", href: CONTACT_URL },
};

export const GUIDE: NewsItem = {
    type: "Guide",
    icon: Download01Icon,
    title: "Vos premiers pas en QHSE",
    action: { label: "Télécharger le guide", href: CONTACT_URL },
};

export const ARTICLE: NewsItem = {
    type: "Article",
    icon: News01Icon,
    title: "Document\u00a0unique\u00a0: quand\u00a0le\u00a0mettre à\u00a0jour\u00a0?",
    action: { label: "Lire l’article", href: CONTACT_URL },
};
