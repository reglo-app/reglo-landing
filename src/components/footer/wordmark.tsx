"use client";

import { useRef } from "react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/**
 * The name of the brand over the whole width, barely visible, cut by the end
 * of the page. It comes up from below when it gets on screen.
 */
export function Wordmark({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn("pointer-events-none overflow-hidden", className)}
        >
            {/* The view box is the outline of the word, without the bottom of
                the letters. `textLength` keeps the full width with the
                fallback font. */}
            <svg viewBox="62 0 3510 610" className="block w-full">
                <text
                    y="766"
                    textLength="3595"
                    lengthAdjust="spacingAndGlyphs"
                    className={cn(
                        "fill-brand-teal/6 font-display text-[1000px] font-black transition-transform duration-1200 ease-(--ease-shrink) motion-reduce:transition-none",
                        !inView && "motion-safe:translate-y-1/3",
                    )}
                >
                    REGLO
                </text>
            </svg>
        </div>
    );
}
