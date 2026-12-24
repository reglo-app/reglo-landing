import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

import {
    ABSENCE_CHOICES,
    ROLES,
    SECTORS,
    type Role,
} from "@/components/simulator/questions";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
    COST_SOURCE_URL,
    estimateAccidentCost,
    PREVENTION_SOURCE_URL,
    type Absence,
    type Sector,
} from "@/lib/accident-cost";
import { DEMO_URL } from "@/lib/links";

const euros = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
});

type EstimateProps = {
    roles: readonly Role[];
    sector: Sector;
    absence: Absence;
};

/** Result of the simulator, with the origin of every figure. */
export function Estimate({ roles, sector, absence }: EstimateProps) {
    const cost = estimateAccidentCost(sector, absence);
    const sectorLabel = SECTORS.find(({ value }) => value === sector)?.label;
    const absenceLabel = ABSENCE_CHOICES.find(
        ({ value }) => value === absence,
    )?.label;

    return (
        <div className="flex animate-step-in flex-col gap-5 motion-reduce:animate-none md:gap-6">
            <div className="grid gap-3 md:grid-cols-[1.15fr_1fr] md:gap-4">
                <div className="on-dark bg-brand-gradient flex flex-col gap-5 min-w-0 rounded-2xl p-6 text-white md:p-8">
                    <p className="text-[0.9375rem] leading-snug">
                        {sectorLabel}, arrêt&nbsp;:{" "}
                        {absenceLabel?.toLowerCase()}
                    </p>
                    <p className="flex flex-col">
                        <span className="text-lg">Environ</span>
                        <span className="font-display text-[min(12vw,4rem)] leading-none font-black whitespace-nowrap md:text-[4rem]">
                            {euros.format(cost.total)}
                        </span>
                    </p>
                    <p className="text-[1.0625rem] leading-snug">
                        C’est l’ordre de grandeur de ce que la prévention vous
                        fait économiser quand elle évite un tel accident.
                    </p>
                    <Button
                        asChild
                        variant="highlight"
                        className="mt-auto md:self-start"
                    >
                        <a href={DEMO_URL}>
                            Demander une démo
                            <Icon icon={ArrowRight02Icon} />
                        </a>
                    </Button>
                </div>
                <dl className="grid gap-3 md:gap-4">
                    <Part
                        label="Coût direct"
                        amount={euros.format(cost.direct)}
                        text="Soins et indemnités. Selon la taille de votre entreprise, il fait monter votre cotisation accidents du travail."
                    />
                    <Part
                        label="Coût caché"
                        amount={euros.format(cost.hidden)}
                        text="Production perturbée, remplacement, enquête, temps passé, à la charge de l’entreprise."
                    />
                </dl>
            </div>

            <ul className="grid gap-2 text-base leading-snug text-green-600">
                {ROLES.filter(({ value }) => roles.includes(value)).map(
                    ({ value, label, icon, advice }) => (
                        <li key={value} className="flex items-start gap-2.5">
                            {icon && (
                                <Icon
                                    icon={icon}
                                    className="size-5 shrink-0 text-green-700"
                                />
                            )}
                            <span>
                                <strong className="font-semibold text-brand-teal">
                                    {label}&nbsp;:
                                </strong>{" "}
                                {advice}
                            </span>
                        </li>
                    ),
                )}
            </ul>

            <p className="border-t border-green-50 pt-4 text-sm leading-normal text-green-600">
                Estimation indicative, hors séquelles permanentes. Coût
                direct&nbsp;:{" "}
                <SourceLink href={COST_SOURCE_URL}>
                    coûts moyens officiels 2026
                </SourceLink>
                . Coût caché&nbsp;: estimé à 3 fois le coût direct, un ordre de
                grandeur courant. Des études estiment qu’1&nbsp;€ investi en
                prévention rapporte 2,20&nbsp;€ (
                <SourceLink href={PREVENTION_SOURCE_URL}>EU-OSHA</SourceLink>).
            </p>
        </div>
    );
}

function Part({
    label,
    amount,
    text,
}: {
    label: string;
    amount: string;
    text: string;
}) {
    return (
        <div className="flex flex-col gap-1 rounded-2xl bg-green-50 p-5 md:px-6">
            <dt className="text-[0.9375rem] font-semibold text-green-700">
                {label}
            </dt>
            <dd className="flex flex-col gap-1.5">
                <span className="font-display text-[1.75rem] leading-tight font-black text-brand-teal">
                    {amount}
                </span>
                <span className="text-[0.9375rem] leading-snug text-green-600">
                    {text}
                </span>
            </dd>
        </div>
    );
}

function SourceLink({ href, children }: { href: string; children: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-brand-teal underline underline-offset-2"
        >
            {children}
            <span className="sr-only"> (nouvel onglet)</span>
        </a>
    );
}
