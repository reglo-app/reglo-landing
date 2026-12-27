"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";

import { CURTAIN_AT, CURTAIN_EASE } from "@/components/intro/intro";
import { LOGO_SHAPES } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

/** Milliseconds since the visitor sees the page, thus the logo. */
function timeOnScreen() {
    const [paint] = performance.getEntriesByName("first-contentful-paint");
    return paint ? performance.now() - paint.startTime : 0;
}

/**
 * Opening of the page: the logo draws itself on a light curtain, which then
 * goes up. The elements of the page with `arrive()` start at the same time.
 */
export function Opening({ children }: { children: ReactNode }) {
    const [state, setState] = useState<"closed" | "open" | "done">("closed");

    useEffect(() => {
        document.documentElement.dataset.intro ||= "play";
        // On a slow phone, the logo is already drawn when the scripts start.
        const timer = setTimeout(
            () => setState("open"),
            Math.max(0, CURTAIN_AT - timeOnScreen()),
        );
        return () => clearTimeout(timer);
    }, []);

    return (
        <motion.div
            initial="closed"
            animate={state === "closed" ? "closed" : "open"}
            className="contents"
        >
            {state !== "done" && <Curtain onGone={() => setState("done")} />}
            {children}
        </motion.div>
    );
}

const CURTAIN = {
    closed: { clipPath: "inset(0% 0% 0% 0% round 0 0 40px 40px)" },
    open: {
        clipPath: "inset(0% 0% 100% 0% round 0 0 40px 40px)",
        transition: { duration: 1, ease: CURTAIN_EASE },
    },
};
const LOGO = {
    closed: { y: "0%" },
    open: { y: "-60%", transition: { duration: 1, ease: CURTAIN_EASE } },
};

function Curtain({ onGone }: { onGone: () => void }) {
    return (
        // Taller than the window: its round corners are only seen once it moves.
        <motion.div
            aria-hidden="true"
            data-curtain
            variants={CURTAIN}
            onAnimationComplete={(name) => {
                if (name === "open") onGone();
            }}
            className="fixed inset-x-0 top-0 z-60 h-[calc(100%+2.5rem)] bg-green-50"
        >
            <div className="flex h-dvh items-center justify-center">
                <motion.div variants={LOGO}>
                    <DrawnLogo />
                </motion.div>
            </div>
        </motion.div>
    );
}

/** Lines through the middle of the two limbs, thick enough to cover them. */
const LIMBS = [
    { shape: LOGO_SHAPES.back, line: "M-4 4L24.5 29.5L4 36.5", delay: "" },
    {
        shape: LOGO_SHAPES.front,
        line: "M21 12L55 40.5",
        delay: "[animation-delay:400ms]",
    },
];
const PETALS = [
    { shape: LOGO_SHAPES.head, delay: "[animation-delay:700ms]" },
    { shape: LOGO_SHAPES.arm, delay: "[animation-delay:820ms]" },
];

/** In CSS, not with Motion: it starts before the scripts of the page. */
function DrawnLogo() {
    return (
        <svg
            viewBox="0 0 54 42"
            className="w-[min(46vw,17rem)] animate-logo-rise overflow-visible fill-brand-green"
        >
            {LIMBS.map(({ shape, line, delay }, index) => (
                <g key={line}>
                    <mask
                        id={`intro-limb-${index}`}
                        maskUnits="userSpaceOnUse"
                        x="-6"
                        y="-6"
                        width="66"
                        height="54"
                    >
                        <path
                            d={line}
                            pathLength="1"
                            strokeDasharray="1"
                            className={cn(
                                "animate-logo-limb fill-none stroke-white stroke-16",
                                delay,
                            )}
                        />
                    </mask>
                    <path d={shape} mask={`url(#intro-limb-${index})`} />
                </g>
            ))}
            {PETALS.map(({ shape, delay }) => (
                <path
                    key={shape}
                    d={shape}
                    className={cn(
                        "origin-center animate-logo-petal [transform-box:fill-box]",
                        delay,
                    )}
                />
            ))}
        </svg>
    );
}
