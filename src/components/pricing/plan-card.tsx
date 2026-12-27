import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { motion } from "motion/react";

import { Logo } from "@/components/layout/logo";
import { item } from "@/components/motion/reveal";
import {
    monthlyPrice,
    type Billing,
    type Plan,
} from "@/components/pricing/plans";
import { Price } from "@/components/pricing/price";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DEMO_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const WHOLE = new Intl.NumberFormat("fr-FR");

type PlanCardProps = {
    plan: Plan;
    billing: Billing;
    /** 1 to 3: number of brand symbols drawn above the name. */
    rank: number;
    selected: boolean;
    onPick: () => void;
};

/**
 * The whole card can be clicked to pick the plan. Below `lg`, the cards are
 * stacked and only the picked one is unfolded, to keep the three prices on
 * the same screen as the slider.
 */
export function PlanCard({
    plan,
    billing,
    rank,
    selected,
    onPick,
}: PlanCardProps) {
    const price = monthlyPrice(plan, billing);

    return (
        <motion.li
            {...item()}
            data-selected={selected || undefined}
            className={cn(
                "group/plan relative rounded-3xl p-5 transition-colors duration-300 ease-out motion-reduce:transition-none sm:p-6 lg:p-8 xl:rounded-4xl xl:p-9",
                selected
                    ? "on-dark bg-brand-teal text-white"
                    : "bg-green-100 hover:bg-green-200",
            )}
        >
            <div className="flex h-7 items-center justify-between max-lg:hidden">
                <span className="flex gap-1.5 transition-colors duration-300 group-data-selected/plan:text-brand-yellow motion-reduce:transition-none">
                    {Array.from({ length: rank }, (_, index) => (
                        <Logo key={index} className="w-7 xl:w-7" />
                    ))}
                </span>
                {selected && <YourPlan />}
            </div>

            <div className="flex items-end justify-between gap-4 lg:mt-6 lg:block">
                <div>
                    {selected && (
                        <YourPlan className="mb-2.5 block lg:hidden" />
                    )}
                    <h3 className="font-display text-xl leading-tight font-black uppercase lg:text-[1.625rem]">
                        <button
                            type="button"
                            aria-pressed={selected}
                            onClick={onPick}
                            className="uppercase after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus-ring xl:focus-visible:after:rounded-4xl"
                        >
                            {plan.name}
                        </button>
                    </h3>
                    <p className="mt-1 text-base lg:text-lg">
                        {plan.min} à {plan.max} salariés
                    </p>
                </div>
                <Price amount={price} note="HT / mois" />
            </div>

            <div className="grid transition-[grid-template-rows,visibility] duration-400 ease-(--ease-shrink) motion-reduce:transition-none max-lg:invisible max-lg:grid-rows-[0fr] max-lg:group-data-selected/plan:visible max-lg:group-data-selected/plan:grid-rows-[1fr]">
                <div className="min-h-0 overflow-hidden">
                    <p className="pt-4 text-pretty lg:pt-5">
                        {billing === "annual"
                            ? `${WHOLE.format(price * 12)}\u00a0€ HT facturés une fois par an`
                            : `Environ ${Math.round(price / 30)}\u00a0€ par jour pour toute l’entreprise`}
                    </p>
                    <Button
                        asChild
                        variant={selected ? "highlight" : "outline"}
                        className={cn(
                            "relative z-10 mt-5 w-full lg:mt-8",
                            !selected && "border-transparent hover:bg-white/60",
                        )}
                    >
                        <a href={DEMO_URL}>
                            Demander une démo
                            <Icon icon={ArrowRight02Icon} />
                        </a>
                    </Button>
                </div>
            </div>
        </motion.li>
    );
}

function YourPlan({ className }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "w-fit rounded-lg bg-brand-yellow/15 px-2.5 py-1 text-[0.9375rem] leading-5 font-medium text-brand-yellow",
                className,
            )}
        >
            Votre formule
        </span>
    );
}
