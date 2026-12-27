import * as motion from "motion/react-client";

import { FeatureTabs } from "@/components/features/feature-tabs";
import { reveal } from "@/components/motion/reveal";
import { Highlight } from "@/components/ui/highlight";
import { SECTION_IDS } from "@/lib/links";

export function FeaturesSection() {
    return (
        <section
            id={SECTION_IDS.features}
            aria-labelledby="features-title"
            className="overflow-x-clip px-5 py-18 md:py-24 xl:px-12"
        >
            <div className="mx-auto max-w-[80rem]">
                <FeatureTabs>
                    <motion.div {...reveal()} className="max-xl:text-center">
                        <h2
                            id="features-title"
                            className="font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] text-brand-teal uppercase"
                        >
                            <span className="sm:whitespace-nowrap">
                                <span className="max-sm:block">Mesurez, </span>
                                <span className="max-sm:block">réduisez, </span>
                            </span>
                            <span className="block">rendez compte </span>
                            <span className="block">
                                avec <Highlight>Réglo</Highlight>
                            </span>
                        </h2>
                        <p className="mt-4 text-[1.0625rem] leading-normal text-green-600 md:text-lg">
                            Fini Excel, place à Réglo.
                        </p>
                    </motion.div>
                </FeatureTabs>
            </div>
        </section>
    );
}
