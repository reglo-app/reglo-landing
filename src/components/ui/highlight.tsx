import * as motion from "motion/react-client";

import { EASE_SHRINK, ON_SCREEN } from "@/components/motion/reveal";

const STROKE = {
    hidden: { clipPath: "inset(0% 100% 0% 0%)" },
    shown: {
        clipPath: "inset(0% 0% 0% 0%)",
        transition: { duration: 0.8, ease: EASE_SHRINK, delay: 0.45 },
    },
};

/**
 * Words underlined with the yellow marker stroke of the brand. The stroke goes
 * a little past the words, and the margin keeps it off the words around.
 * It is drawn from left to right when it gets on screen.
 */
export function Highlight({ children }: { children: string }) {
    return (
        <motion.span
            {...ON_SCREEN}
            className="relative isolate mx-[0.1em] inline-block whitespace-nowrap"
        >
            <motion.svg
                data-motion="reveal"
                variants={STROKE}
                aria-hidden="true"
                viewBox="0 0 352 44"
                preserveAspectRatio="none"
                className="absolute top-[28%] left-[-0.14em] -z-10 h-[66%] w-[calc(100%+0.28em)] rotate-[1.5deg] fill-brand-yellow"
            >
                <path d="M10.4028 9.93149C80.4028 -0.0685092 193.453 -2.06851 343.403 1.93149C353.403 3.93149 355.403 25.9315 345.403 35.9315C211.003 43.9315 88.1528 45.9315 6.40278 41.9315C-3.59722 39.9315 -1.59722 13.9315 10.4028 9.93149Z" />
            </motion.svg>
            {children}
        </motion.span>
    );
}
