import {
    CheckmarkBadge01Icon,
    HardHatIcon,
    HealthIcon,
    Leaf01Icon,
} from "@hugeicons/core-free-icons";
import { type IconSvg } from "@/components/ui/icon";

export type Domain = {
    key: "quality" | "hygiene" | "safety" | "environment";
    icon: IconSvg;
    /** Disc in the domain colour, with a readable icon colour. */
    discClass: string;
};

/** The four QHSE pillars, with the same icons as in the application. */
export const DOMAINS: readonly Domain[] = [
    {
        key: "quality",
        icon: CheckmarkBadge01Icon,
        discClass: "bg-quality text-white",
    },
    {
        key: "hygiene",
        icon: HealthIcon,
        discClass: "bg-hygiene text-brand-teal",
    },
    {
        key: "safety",
        icon: HardHatIcon,
        discClass: "bg-safety text-brand-teal",
    },
    {
        key: "environment",
        icon: Leaf01Icon,
        discClass: "bg-environment text-white",
    },
];
