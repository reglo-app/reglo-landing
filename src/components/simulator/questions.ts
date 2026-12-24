import {
    BandageIcon,
    Building03Icon,
    Factory01Icon,
    HardHatIcon,
    HospitalIcon,
    OfficeIcon,
    Restaurant01Icon,
    Store01Icon,
    TestTube01Icon,
    Tree02Icon,
    TruckIcon,
    UserGroupIcon,
    UserShield01Icon,
} from "@hugeicons/core-free-icons";

import { type IconSvg } from "@/components/ui/icon";
import { type Absence, type Sector } from "@/lib/accident-cost";

export type Role = "manager" | "team" | "direction";

type Choice<Value extends string> = {
    value: Value;
    label: string;
    description?: string;
    icon?: IconSvg;
};

export const ROLES: readonly (Choice<Role> & {
    /** What this profile can do with the result. */
    advice: string;
})[] = [
    {
        value: "manager",
        label: "Responsable QHSE",
        description: "Je pilote la prévention et les audits.",
        icon: UserShield01Icon,
        advice: "Un chiffre concret pour défendre votre plan de prévention.",
    },
    {
        value: "team",
        label: "Équipe QHSE",
        description: "Je collecte les données terrain.",
        icon: UserGroupIcon,
        advice: "Une raison de plus de signaler chaque situation à risque.",
    },
    {
        value: "direction",
        label: "Direction",
        description: "Je décide des budgets et des priorités.",
        icon: Building03Icon,
        advice: "Un ordre de grandeur à comparer à votre budget prévention.",
    },
];

export const SECTORS: readonly Choice<Sector>[] = [
    { value: "metal", label: "Métallurgie", icon: Factory01Icon },
    { value: "construction", label: "BTP", icon: HardHatIcon },
    { value: "transport", label: "Transports, énergie", icon: TruckIcon },
    {
        value: "food",
        label: "Alimentation, restauration",
        icon: Restaurant01Icon,
    },
    { value: "chemistry", label: "Chimie, plasturgie", icon: TestTube01Icon },
    { value: "wood", label: "Bois, papier, textile", icon: Tree02Icon },
    { value: "retail", label: "Commerce non alimentaire", icon: Store01Icon },
    { value: "offices", label: "Bureaux, banque, conseil", icon: OfficeIcon },
    {
        value: "care",
        label: "Santé, social, nettoyage, intérim",
        icon: HospitalIcon,
    },
];

export const ABSENCE_CHOICES: readonly Choice<Absence>[] = [
    { value: "none", label: "Aucun ou moins de 4 jours", icon: BandageIcon },
    { value: "days-15", label: "4 à 15 jours", icon: BandageIcon },
    { value: "days-45", label: "16 à 45 jours", icon: BandageIcon },
    { value: "days-90", label: "46 à 90 jours", icon: BandageIcon },
    { value: "days-150", label: "91 à 150 jours", icon: BandageIcon },
    { value: "longer", label: "Plus de 150 jours", icon: BandageIcon },
];
