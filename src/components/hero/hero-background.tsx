import * as motion from "motion/react-client";

import { arrive } from "@/components/intro/intro";

/**
 * Decorative background of the hero: soft lights and the ribbon curve of the
 * brand. The curves are the Figma vectors, inlined because they are
 * stretched to the panel while their stroke keeps a constant width.
 */
export function HeroBackground() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
        >
            <div className="absolute -top-[5.625rem] left-[11.875rem] h-[16.875rem] w-[25.3125rem] rounded-full bg-brand-blue/22 blur-[45px] md:-top-[12.5rem] md:left-auto md:-right-[18.5rem] md:h-[37.5rem] md:w-[56.25rem] md:blur-[100px]" />
            <div className="absolute -bottom-[0.6875rem] left-1/2 h-[31.25rem] w-[56.25rem] -translate-x-1/2 rounded-full bg-mint/35 blur-[100px] max-md:hidden" />

            <motion.svg
                {...arrive("draw", 0.2)}
                viewBox="0 0 1680 1309"
                preserveAspectRatio="none"
                fill="none"
                className="absolute inset-0 size-full stroke-mint max-md:hidden"
            >
                <path
                    d="M-103 519.947C52.309 499.951 197.264 559.938 192.087 679.911C186.91 809.883 52.309 859.871 161.025 974.846C331.865 1149.81 663.191 1009.84 890.978 1059.83C1139.47 1114.81 1346.55 989.843 1491.51 829.878C1595.04 714.904 1636.46 519.947 1740 280"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-[1.5rem] xl:stroke-[2rem]"
                />
            </motion.svg>
            <motion.svg
                {...arrive("draw", 0.2)}
                viewBox="0 0 440 322"
                preserveAspectRatio="none"
                fill="none"
                className="absolute bottom-[6.8125rem] left-1/2 h-[20.125rem] w-[max(27.5rem,113vw)] -translate-x-[49.3%] overflow-visible stroke-mint md:hidden"
            >
                <path
                    d="M0 0C120 20 70 130 40 190C0 290 120 330 220 320C330 310 400 220 440 40"
                    strokeWidth="18"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                />
            </motion.svg>
        </div>
    );
}
