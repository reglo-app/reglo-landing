"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { cascade, reveal } from "@/components/motion/reveal";
import { BillingSwitch } from "@/components/pricing/billing-switch";
import { HeadcountSlider } from "@/components/pricing/headcount-slider";
import { PlanCard } from "@/components/pricing/plan-card";
import {
    HEADCOUNTS,
    PLANS,
    type Billing,
    middleStop,
    monthlyPrice,
    planFor,
} from "@/components/pricing/plans";
import { RollingValue } from "@/components/pricing/rolling-value";

const CENTS = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

/** The headcount tells which plan applies, and picking a plan moves it. */
export function PlanPicker() {
    const [stop, setStop] = useState(() => HEADCOUNTS.indexOf(60));
    const [billing, setBilling] = useState<Billing>("monthly");
    const headcount = HEADCOUNTS[stop];
    const current = planFor(headcount);

    return (
        <>
            <motion.div
                {...reveal("below", 0.15)}
                className="mx-auto mt-9 max-w-[62rem] md:mt-12"
            >
                <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
                    <HeadcountSlider stop={stop} onChange={setStop} />
                    <BillingSwitch billing={billing} onChange={setBilling} />
                </div>
                <p className="mt-4 text-center text-balance text-[1.0625rem] leading-normal text-green-600 md:text-lg">
                    Soit{" "}
                    <strong className="font-semibold text-brand-teal">
                        <RollingValue>
                            {CENTS.format(
                                monthlyPrice(current, billing) / headcount,
                            )}
                        </RollingValue>
                        &nbsp;€
                    </strong>{" "}
                    HT par salarié et par mois
                </p>
            </motion.div>
            <motion.ul
                {...cascade(0.12)}
                className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-3 lg:gap-4"
            >
                {PLANS.map((plan, index) => (
                    <PlanCard
                        key={plan.key}
                        plan={plan}
                        billing={billing}
                        rank={index + 1}
                        selected={plan === current}
                        onPick={() => {
                            if (plan !== current) setStop(middleStop(plan));
                        }}
                    />
                ))}
            </motion.ul>
        </>
    );
}
