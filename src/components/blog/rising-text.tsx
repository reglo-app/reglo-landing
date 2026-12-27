"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView } from "motion/react";

import { EASE_SHRINK } from "@/components/motion/reveal";

/**
 * Text whose paragraphs and list items rise one by one while the page is read.
 * It finds them itself, so that the posts only contain plain HTML. What is on
 * the screen from the start does not move, and nothing is hidden without
 * script.
 */
export function RisingText({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const blocks = Array.from(
            ref.current?.querySelectorAll<HTMLElement>(
                ":scope > :not(ul), :scope > ul > li",
            ) ?? [],
        ).filter(
            (block) => block.getBoundingClientRect().top > window.innerHeight,
        );
        for (const block of blocks) block.style.opacity = "0";

        const stop = inView(
            blocks,
            (block) => {
                animate(
                    block,
                    { opacity: [0, 1], y: [36, 0] },
                    { duration: 0.8, ease: EASE_SHRINK },
                );
            },
            { margin: "0px 0px -8% 0px" },
        );
        return () => {
            stop();
            for (const block of blocks) block.style.opacity = "";
        };
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
