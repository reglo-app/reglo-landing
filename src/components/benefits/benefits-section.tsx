import * as motion from "motion/react-client";

import { BenefitPanels } from "@/components/benefits/benefit-panels";
import { GrowingSection } from "@/components/motion/growing-section";
import { EASE_SHRINK, cascade, reveal } from "@/components/motion/reveal";
import { Highlight } from "@/components/ui/highlight";
import { SECTION_IDS } from "@/lib/links";

/** The ribbon unrolls behind the panels while they come in. */
const UNROLL = {
    hidden: { clipPath: "inset(-20% 100% -20% 0%)" },
    shown: {
        clipPath: "inset(-20% 0% -20% 0%)",
        transition: { duration: 1.8, ease: EASE_SHRINK, delay: 0.3 },
    },
};

export function BenefitsSection() {
    return (
        <GrowingSection
            id={SECTION_IDS.benefits}
            aria-labelledby="benefits-title"
            data-dark-panel
            className="on-dark bg-green-panel overflow-x-clip px-5 py-18 text-white md:py-24 xl:px-12"
        >
            <motion.h2
                {...reveal()}
                id="benefits-title"
                className="text-center font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] text-balance uppercase"
            >
                <span className="block">Ne perdez plus de temps&nbsp;: </span>
                <span className="block">
                    <span className="text-brand-teal">
                        <Highlight>optimisez</Highlight>
                    </span>{" "}
                    votre QHSE
                </span>
            </motion.h2>
            <motion.div
                {...cascade(0.12)}
                className="relative -mx-5 mt-7 px-5 md:mt-12 xl:-mx-12 xl:px-12"
            >
                <Ribbon />
                <BenefitPanels />
            </motion.div>
        </GrowingSection>
    );
}

/** Light ribbon passing behind the panels, seen in the gaps and the margins. */
function Ribbon() {
    return (
        <motion.svg
            data-motion="reveal"
            variants={UNROLL}
            aria-hidden="true"
            viewBox="0 0 1876 304"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute top-[30%] -left-[5.3%] h-[17rem] w-[108.5%] overflow-visible stroke-green-50 max-xl:hidden"
        >
            <path
                d="M0 117.5C7.2 76 35.2-5 89.4 4C157 15.200 194.400 315.200 419.200 175.100C644 35.100 747.100-35.400 876.900 17.700C1006.700 70.700 1290.600 494.700 1593.600 201.700C1836.100-32.700 1868.800 37.300 1875 135"
                vectorEffect="non-scaling-stroke"
                className="stroke-[1.75rem]"
            />
        </motion.svg>
    );
}
