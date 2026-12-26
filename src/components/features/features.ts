import { type StaticImageData } from "next/image";
import {
    Analytics01Icon,
    CheckListIcon,
    FileValidationIcon,
} from "@hugeicons/core-free-icons";

import actionsMobile from "@/assets/features/actions-mobile.webp";
import actions from "@/assets/features/actions.webp";
import diagnosticMobile from "@/assets/features/diagnostic-mobile.webp";
import diagnostic from "@/assets/features/diagnostic.webp";
import documentsMobile from "@/assets/features/documents-mobile.webp";
import documents from "@/assets/features/documents.webp";
import { type IconSvg } from "@/components/ui/icon";

export type Feature = {
    key: "measure" | "reduce" | "account";
    label: string;
    icon: IconSvg;
    text: string;
    /** Gradient behind the screen. */
    gradientClass: string;
    /** The page of the application, taken on a computer and on a phone. */
    screen: { alt: string; desktop: StaticImageData; mobile: StaticImageData };
};

export const FEATURES: readonly Feature[] = [
    {
        key: "measure",
        label: "Mesurez",
        icon: Analytics01Icon,
        text: "Un diagnostic guidé, un score pour chacun des quatre domaines QHSE et les points à traiter en priorité.",
        gradientClass: "from-brand-green to-teal-700",
        screen: {
            alt: "Page Résultat du diagnostic : score global de 62 sur 100, qualité 72, hygiène-santé 58, sécurité 50 et environnement 77.",
            desktop: diagnostic,
            mobile: diagnosticMobile,
        },
    },
    {
        key: "reduce",
        label: "Réduisez",
        icon: CheckListIcon,
        text: "Chaque risque devient une action, avec un responsable et une échéance. Sur le terrain, un QR code suffit pour signaler un danger.",
        gradientClass: "from-brand-blue to-blue-500",
        screen: {
            alt: "Page Plan d’actions : chaque action avec son domaine, son responsable, son échéance et son statut.",
            desktop: actions,
            mobile: actionsMobile,
        },
    },
    {
        key: "account",
        label: "Rendez compte",
        icon: FileValidationIcon,
        text: "Vos justificatifs sont rangés par domaine. Le dossier à remettre à un auditeur ou à un inspecteur se télécharge en un clic.",
        gradientClass: "from-yellow-200 to-yellow-400",
        screen: {
            alt: "Page Justificatifs : dossier de contrôle à télécharger et liste des documents déposés.",
            desktop: documents,
            mobile: documentsMobile,
        },
    },
];
