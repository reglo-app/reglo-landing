import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import * as motion from "motion/react-client";

import { reveal } from "@/components/motion/reveal";
import { Included } from "@/components/pricing/included";
import { PlanPicker } from "@/components/pricing/plan-picker";
import { Highlight } from "@/components/ui/highlight";
import { Icon } from "@/components/ui/icon";
import { DEMO_URL, SECTION_IDS } from "@/lib/links";

export function PricingSection() {
    return (
        <section
            id={SECTION_IDS.pricing}
            aria-labelledby="pricing-title"
            className="overflow-x-clip px-5 py-18 md:py-24 xl:px-12"
        >
            <div className="mx-auto max-w-[76rem]">
                <motion.h2
                    {...reveal()}
                    id="pricing-title"
                    className="text-center font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] text-balance uppercase"
                >
                    <span className="md:block">Des formules adaptées </span>
                    <span className="whitespace-nowrap">
                        à vos <Highlight>besoins</Highlight>
                    </span>
                </motion.h2>
                <motion.p
                    {...reveal("below", 0.1)}
                    className="mx-auto mt-5 max-w-[38rem] text-center text-[1.0625rem] leading-normal text-balance text-green-600 md:text-lg"
                >
                    La même plateforme pour tous, à un prix qui suit la taille
                    de votre entreprise.
                </motion.p>

                <PlanPicker />
                <Included />

                <p className="mt-4 text-center text-[1.0625rem] leading-normal text-balance text-green-600">
                    Moins de 20 ou plus de 250 salariés&nbsp;?{" "}
                    <a
                        href={DEMO_URL}
                        className="group/link inline-flex items-center gap-1.5 font-semibold whitespace-nowrap text-brand-teal"
                    >
                        <span className="link-underline group-hover/link:bg-[length:100%_2px] group-focus-visible/link:bg-[length:100%_2px]">
                            Parlons de votre projet
                        </span>
                        <Icon
                            icon={ArrowRight02Icon}
                            className="size-5 transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none"
                        />
                    </a>
                </p>
            </div>
        </section>
    );
}
