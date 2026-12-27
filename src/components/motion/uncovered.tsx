"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * End of the page: the content scrolls slower than the rest, as if the page
 * was lifted off it. It is in place once the page is scrolled to the end.
 */
export function Uncovered({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end end"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [-90, 0]);

    return (
        // The outer box does not move: it is the one measured.
        <div ref={ref}>
            <motion.div data-motion="reveal" style={{ y }}>
                {children}
            </motion.div>
        </div>
    );
}
