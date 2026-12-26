import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

import { SupportIllustration } from "@/components/support/support-illustration";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DEMO_URL, SECTION_IDS } from "@/lib/links";

export function SupportSection() {
    return (
        <section
            id={SECTION_IDS.support}
            aria-labelledby="support-title"
            className="overflow-x-clip px-5 py-18 md:py-24 xl:px-12"
        >
            {/* The elbow goes a little past the card on the right, as in the
                design. */}
            <div className="on-dark relative mx-auto max-w-[80rem] rounded-3xl bg-linear-96 from-green-500 from-40% to-brand-teal to-80% px-6 pt-8 text-white sm:px-10 sm:pt-12 lg:flex lg:min-h-[27rem] lg:items-center lg:rounded-4xl lg:py-14 lg:pl-14 xl:pl-18">
                <div className="lg:w-[43%]">
                    <h2
                        id="support-title"
                        className="font-display text-[min(6.9vw,2.5rem)] leading-[1.12] font-black tracking-[-0.01em] text-balance uppercase"
                    >
                        Plus qu’une application&nbsp;: un accompagnement sur
                        mesure
                    </h2>
                    <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-normal text-pretty md:mt-5 md:text-lg">
                        Une plateforme adaptable à votre organisation, et des
                        experts qui viennent dans votre entreprise pour vous
                        aider à la déployer.
                    </p>
                    <Button
                        asChild
                        variant="highlight"
                        className="mt-6 max-sm:w-full md:mt-8"
                    >
                        <a href={DEMO_URL}>
                            Parler à un expert
                            <Icon icon={ArrowRight02Icon} />
                        </a>
                    </Button>
                </div>
                <SupportIllustration />
            </div>
        </section>
    );
}
