import { Download01Icon } from "@hugeicons/core-free-icons";

import {
    ARTICLE_POST,
    INTERVIEW_POST,
    postPath,
    type Post,
} from "@/components/blog/posts";
import { type IconSvg } from "@/components/ui/icon";
import { CONTACT_URL } from "@/lib/links";

export type NewsItem = {
    type: string;
    icon: IconSvg;
    title: string;
    action: { label: string; href: string };
};

function fromPost(post: Post, label: string): NewsItem {
    const { type, icon, title } = post;
    return { type, icon, title, action: { label, href: postPath(post) } };
}

export const INTERVIEW = fromPost(INTERVIEW_POST, "Voir l’interview");

/** The guide does not exist yet: until it does, its link leads to the footer. */
export const GUIDE: NewsItem = {
    type: "Guide",
    icon: Download01Icon,
    title: "Vos premiers pas en QHSE",
    action: { label: "Télécharger le guide", href: CONTACT_URL },
};

export const ARTICLE = fromPost(ARTICLE_POST, "Lire l’article");
