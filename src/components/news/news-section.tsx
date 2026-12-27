import Image from "next/image";
import * as motion from "motion/react-client";

import jeanDupont from "@/assets/benefits/jean-dupont.webp";
import { cascade, item, reveal } from "@/components/motion/reveal";
import { ARTICLE, GUIDE, INTERVIEW } from "@/components/news/news";
import { NewsCard } from "@/components/news/news-card";
import { CalendarPage, GuideCover } from "@/components/news/news-visuals";
import { Highlight } from "@/components/ui/highlight";
import { SECTION_IDS } from "@/lib/links";

export function NewsSection() {
    return (
        <section
            id={SECTION_IDS.news}
            aria-labelledby="news-title"
            className="overflow-x-clip px-5 py-18 md:py-24 xl:px-12"
        >
            <div className="mx-auto max-w-[76rem]">
                <motion.h2
                    {...reveal()}
                    id="news-title"
                    className="text-center font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] uppercase"
                >
                    <span className="max-sm:block">Toutes nos</span>{" "}
                    <Highlight>actualités</Highlight>
                </motion.h2>

                <motion.div
                    {...cascade(0.15)}
                    className="mt-9 grid gap-3 md:mt-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2 lg:gap-4"
                >
                    <NewsCard
                        item={INTERVIEW}
                        featured
                        from="left"
                        className="min-h-[29rem] bg-green-panel md:col-span-2 md:min-h-[24rem] lg:col-span-1 lg:row-span-2 lg:min-h-[33rem]"
                    >
                        <span className="absolute -z-10 max-md:-top-[4%] max-md:-right-[12%] max-md:w-[88%] aspect-square rounded-full bg-mint/60 md:-right-[6%] md:bottom-[-22%] md:h-[104%]" />
                        {/* Jean stands up from the bottom of the card. */}
                        <motion.div
                            {...item("below", 0.35)}
                            className="absolute inset-0 -z-10"
                        >
                            <Image
                                src={jeanDupont}
                                alt=""
                                sizes="(min-width: 64rem) 30rem, 22rem"
                                className="absolute -right-[2%] w-auto max-w-none origin-bottom transition-transform duration-700 ease-(--ease-shrink) group-hover/news:scale-103 max-md:top-[9%] max-md:h-[80%] max-[22.5rem]:top-[15%] motion-reduce:transition-none md:-bottom-px md:h-[92%] lg:h-[82%] xl:h-[87%]"
                            />
                        </motion.div>
                        <span className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-t from-teal-700 from-45% to-transparent md:hidden" />
                    </NewsCard>
                    <NewsCard
                        id={SECTION_IDS.guide}
                        item={GUIDE}
                        from="right"
                        className="min-h-[16rem] bg-brand-blue"
                    >
                        <GuideCover />
                    </NewsCard>
                    <NewsCard
                        item={ARTICLE}
                        from="right"
                        className="min-h-[16rem] bg-green-200"
                    >
                        <CalendarPage />
                    </NewsCard>
                </motion.div>
            </div>
        </section>
    );
}
