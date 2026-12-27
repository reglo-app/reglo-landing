import Image from "next/image";
import { type Variants } from "motion/react";
import * as motion from "motion/react-client";
import { Calculator01Icon } from "@hugeicons/core-free-icons";

import characterLaptop from "@/assets/simulator/character-laptop.png";
import { EASE_SHRINK, cascade, item, reveal } from "@/components/motion/reveal";
import { Simulator } from "@/components/simulator/simulator";
import { Highlight } from "@/components/ui/highlight";
import { SectionBadge } from "@/components/ui/section-badge";
import { SECTION_IDS } from "@/lib/links";

/** The character runs in along the top edge of the card, in three strides. */
const RUN_IN: Variants = {
    hidden: { opacity: 0, x: -220, y: 0, rotate: 5 },
    shown: {
        opacity: 1,
        x: 0,
        y: [0, -16, 0, -12, 0, -6, 0],
        rotate: 0,
        transition: {
            delay: 0.4,
            duration: 1.3,
            ease: EASE_SHRINK,
            opacity: { delay: 0.4, duration: 0.3 },
            y: { delay: 0.4, duration: 1.1, ease: "easeInOut" },
        },
    },
};

export function SimulatorSection() {
    return (
        <section
            id={SECTION_IDS.simulator}
            aria-labelledby="simulator-title"
            className="overflow-x-clip px-5 py-18 md:py-24"
        >
            <div className="mx-auto flex max-w-[66rem] flex-col items-center">
                <motion.div {...reveal()}>
                    <SectionBadge icon={Calculator01Icon}>
                        Simulateur gratuit
                    </SectionBadge>
                </motion.div>
                <motion.h2
                    {...reveal("below", 0.08)}
                    id="simulator-title"
                    className="mt-5 text-center font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] text-balance text-brand-teal uppercase"
                >
                    <span className="md:block">Combien coûte vraiment </span>
                    <span className="md:block">
                        un accident du travail&nbsp;?{" "}
                    </span>
                    <span className="block">
                        <span className="whitespace-nowrap">Chiffrez-le</span>{" "}
                        en <Highlight>2 minutes</Highlight>
                    </span>
                </motion.h2>
                <motion.p
                    {...reveal("below", 0.16)}
                    className="mt-5 max-w-[40rem] text-center text-[1.0625rem] leading-normal text-green-600 md:text-lg"
                >
                    Répondez à quelques questions
                    <span className="max-md:hidden"> sur votre entreprise</span>
                    &nbsp;: Réglo estime le coût direct et caché d’un accident,
                    et ce que la prévention vous fait économiser.
                </motion.p>
                <motion.div
                    {...cascade()}
                    className="relative mt-6 w-full xl:mt-10"
                >
                    {/* Runs on the top edge of the card, beside the title when
                        there is room for it. */}
                    <motion.div
                        data-motion="reveal"
                        variants={RUN_IN}
                        className="mx-auto -mb-px w-[10.625rem] xl:absolute xl:bottom-[calc(100%-0.125rem)] xl:left-[max(-13.5rem,calc((66rem-100vw)/2+1.5rem))] xl:mb-0 xl:w-[clamp(14rem,20vw,21rem)]"
                    >
                        <Image
                            src={characterLaptop}
                            alt=""
                            sizes="(min-width: 1150px) 300px, 170px"
                            className="h-auto w-full"
                        />
                    </motion.div>
                    <motion.div {...item()}>
                        <Simulator />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
