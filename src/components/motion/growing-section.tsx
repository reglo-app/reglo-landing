"use client";

import { useRef, type ComponentProps } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Full width section that starts as a narrower rounded card and opens up to
 * the edges of the window while it scrolls in.
 */
export function GrowingSection(props: ComponentProps<typeof motion.section>) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "start 0.25"],
    });
    const clipPath = useTransform(
        scrollYProgress,
        [0, 1],
        ["inset(0% 7% 0% 7% round 64px)", "inset(0% 0% 0% 0% round 0px)"],
    );

    return (
        <motion.section
            {...props}
            ref={ref}
            data-motion="reveal"
            style={{ clipPath }}
        />
    );
}
