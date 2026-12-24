import Image from "next/image";
import { Calculator01Icon } from "@hugeicons/core-free-icons";

import characterLaptop from "@/assets/simulator/character-laptop.png";
import { Simulator } from "@/components/simulator/simulator";
import { Highlight } from "@/components/ui/highlight";
import { SectionBadge } from "@/components/ui/section-badge";
import { SECTION_IDS } from "@/lib/links";

export function SimulatorSection() {
    return (
        <section
            id={SECTION_IDS.simulator}
            aria-labelledby="simulator-title"
            className="overflow-x-clip px-5 py-18 md:py-24"
        >
            <div className="mx-auto flex max-w-[66rem] flex-col items-center">
                <SectionBadge icon={Calculator01Icon}>
                    Simulateur gratuit
                </SectionBadge>
                <h2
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
                </h2>
                <p className="mt-5 max-w-[40rem] text-center text-[1.0625rem] leading-normal text-green-600 md:text-lg">
                    Répondez à quelques questions
                    <span className="max-md:hidden"> sur votre entreprise</span>
                    &nbsp;: Réglo estime le coût direct et caché d’un accident,
                    et ce que la prévention vous fait économiser.
                </p>
                <div className="relative mt-6 w-full xl:mt-10">
                    {/* Runs on the top edge of the card, beside the title when
                        there is room for it. */}
                    <Image
                        src={characterLaptop}
                        alt=""
                        sizes="(min-width: 1150px) 300px, 170px"
                        className="mx-auto -mb-px h-auto w-[10.625rem] xl:absolute xl:bottom-[calc(100%-0.125rem)] xl:left-[max(-13.5rem,calc((66rem-100vw)/2+1.5rem))] xl:mb-0 xl:w-[clamp(14rem,20vw,21rem)]"
                    />
                    <Simulator />
                </div>
            </div>
        </section>
    );
}
