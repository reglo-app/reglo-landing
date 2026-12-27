import * as motion from "motion/react-client";

import { JourneyPath } from "@/components/journey/journey-path";
import { reveal } from "@/components/motion/reveal";
import { Highlight } from "@/components/ui/highlight";
import { SECTION_IDS } from "@/lib/links";

export function JourneySection() {
    return (
        <section
            id={SECTION_IDS.journey}
            aria-labelledby="journey-title"
            data-dark-panel
            className="on-dark bg-green-mist overflow-clip rounded-[2.5rem] px-5 pt-20 pb-24 text-white md:pt-28 md:pb-32 xl:rounded-[4rem] xl:px-12"
        >
            <motion.div
                {...reveal()}
                className="mx-auto max-w-[44rem] text-center"
            >
                <h2
                    id="journey-title"
                    className="font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] uppercase"
                >
                    <span className="max-sm:block">Le parcours </span>
                    <span className="text-brand-teal">
                        <Highlight>Réglo</Highlight>
                    </span>
                </h2>
                <p className="mt-4 text-[1.0625rem] leading-normal text-balance md:text-lg">
                    De l’état des lieux au suivi au quotidien, nos experts et la
                    plateforme avancent avec vous à chaque étape.
                </p>
            </motion.div>
            <JourneyPath />
        </section>
    );
}
