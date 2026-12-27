"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/** Picture that slowly comes closer in its frame while it scrolls away. */
export function ZoomingPicture({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLSpanElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.4", "end start"],
    });
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

    return (
        // The outer box does not change: it is the one measured.
        <span ref={ref} className="absolute inset-0">
            <motion.span
                data-motion="reveal"
                style={{ scale }}
                className="absolute inset-0"
            >
                {children}
            </motion.span>
        </span>
    );
}
