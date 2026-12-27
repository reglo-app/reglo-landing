import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import * as motion from "motion/react-client";

import { HeroBackground } from "@/components/hero/hero-background";
import { ProductPreview } from "@/components/hero/product-preview";
import { arrive } from "@/components/intro/intro";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DOMAINS } from "@/lib/domains";
import { DEMO_URL, DIAGNOSTIC_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

export function Hero() {
    return (
        <section aria-labelledby="hero-title">
            <div
                data-dark-panel
                className="on-dark bg-green-panel relative isolate overflow-hidden rounded-b-3xl pt-[4.5rem] text-white md:rounded-b-[2.5rem] md:pt-20 xl:pt-[5.625rem]"
            >
                <HeroBackground />

                <div className="mx-auto mt-[2.375rem] flex flex-col items-center gap-[1.375rem] px-5 text-center md:mt-14 md:gap-6 xl:mt-16">
                    <motion.div {...arrive("rise")}>
                        <FrenchBadge />
                    </motion.div>
                    <motion.h1
                        {...arrive("rise", 0.05)}
                        id="hero-title"
                        className="font-display text-[min(calc((100vw-3.5rem)/8.1),3.5rem)] leading-[1.08] font-black tracking-[-0.01em] uppercase md:text-[min(6.2vw,4rem)] md:leading-[1.1]"
                    >
                        <span className="md:block">
                            <span className="max-md:block">Simplifiez </span>
                            <span className="max-md:block">et boostez </span>
                        </span>
                        <span className="flex flex-wrap items-center justify-center gap-x-[0.25em] md:mt-1.5 md:flex-nowrap">
                            <span className="max-md:w-full">
                                vos objectifs{" "}
                            </span>
                            <DomainDiscs />
                            QHSE
                        </span>
                    </motion.h1>
                    <motion.p
                        {...arrive("rise", 0.1)}
                        className="max-w-[20.375rem] text-[1.0625rem] leading-[1.48] md:max-w-[min(78%,42.5rem)] md:text-xl md:leading-normal md:text-white/88"
                    >
                        Réglo réunit diagnostic, plan d’actions, preuves et
                        formations sur une seule plateforme.
                        <span className="max-md:hidden">
                            {" "}
                            Suivez vos progrès en direct, sans tableur ni prise
                            de tête.
                        </span>
                    </motion.p>
                    <motion.div
                        {...arrive("rise", 0.15)}
                        className="flex gap-3 max-md:w-full max-md:max-w-[26.25rem] max-md:flex-col md:gap-4"
                    >
                        <Button asChild variant="highlight">
                            <a href={DIAGNOSTIC_URL}>
                                Faire mon diagnostic gratuit
                                <Icon icon={ArrowRight02Icon} />
                            </a>
                        </Button>
                        <Button asChild variant="glass">
                            <a href={DEMO_URL}>Demander une démo</a>
                        </Button>
                    </motion.div>
                </div>

                <motion.div
                    {...arrive("surge", 0.5)}
                    className="mt-9 flex justify-center md:mt-12"
                >
                    <ProductPreview />
                </motion.div>
                <div
                    aria-hidden="true"
                    className="bg-panel-fade pointer-events-none absolute inset-x-0 bottom-0 h-[11.875rem] xl:h-[16.25rem]"
                />
            </div>
        </section>
    );
}

function FrenchBadge() {
    return (
        <p className="flex items-center gap-2.5 rounded-full border border-white/25 bg-black/10 py-2 pr-[1.125rem] pl-3.5 text-[0.9375rem] leading-[1.1875rem] font-semibold">
            <span
                aria-hidden="true"
                className="flex h-3.5 w-[1.3125rem] overflow-hidden rounded-[0.1875rem]"
            >
                <span className="flex-1 bg-flag-blue" />
                <span className="flex-1 bg-white" />
                <span className="flex-1 bg-flag-red" />
            </span>
            Solution 100 % française
        </p>
    );
}

/** The four QHSE domains, as overlapping discs sized on the title. */
function DomainDiscs() {
    return (
        <span aria-hidden="true" className="flex shrink-0 md:text-[0.8em]">
            {DOMAINS.map((domain, index) => (
                <motion.span
                    key={domain.key}
                    {...arrive("pop", 0.6 + index * 0.09)}
                    className={cn(
                        "flex size-[1em] items-center justify-center rounded-full border-2 border-white not-first:-ml-[0.1875em] xl:border-3",
                        domain.discClass,
                    )}
                >
                    <Icon icon={domain.icon} className="size-[0.47em]" />
                </motion.span>
            ))}
        </span>
    );
}
