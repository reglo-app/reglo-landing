import { type Transition, type Variants } from "motion/react";

/** Same curve as `--ease-shrink` in theme.css. */
export const EASE_SHRINK = [0.22, 1, 0.36, 1] as const;

const SMOOTH: Transition = { duration: 0.9, ease: EASE_SHRINK };
const SPRING: Transition = { type: "spring", duration: 0.9, bounce: 0.5 };

const REST = { opacity: 1, x: 0, y: 0 };

/** Where an element comes from when it gets on screen. */
const ENTRANCES = {
    below: { hidden: { opacity: 0, y: 60 }, shown: REST, by: SMOOTH },
    left: { hidden: { opacity: 0, x: -60 }, shown: REST, by: SMOOTH },
    right: { hidden: { opacity: 0, x: 60 }, shown: REST, by: SMOOTH },
    /** A panel that comes closer. */
    far: {
        hidden: { opacity: 0, y: 80, scale: 0.92 },
        shown: { ...REST, scale: 1 },
        by: SMOOTH,
    },
    /** A screen lying on its back that stands up. */
    tilted: {
        hidden: {
            opacity: 0,
            y: 100,
            rotateX: 28,
            transformPerspective: 1200,
        },
        shown: {
            ...REST,
            rotateX: 0,
            transitionEnd: { transformPerspective: 0 },
        },
        by: { duration: 1.2, ease: EASE_SHRINK },
    },
    pop: {
        hidden: { opacity: 0, scale: 0.3, rotate: -25 },
        shown: { opacity: 1, scale: 1, rotate: 0 },
        by: SPRING,
    },
} satisfies Record<string, { hidden: object; shown: object; by: Transition }>;

export type Entrance = keyof typeof ENTRANCES;

/** Plays once, when the element is a little above the bottom of the window. */
export const ON_SCREEN = {
    initial: "hidden",
    whileInView: "shown",
    viewport: { once: true, margin: "0px 0px -15% 0px" },
} as const;

/**
 * Props of a `motion` element that waits for its parent (`cascade`) to come
 * in. `data-motion` lets globals.css show it at once with reduced motion.
 */
export function item(from: Entrance = "below", delay?: number) {
    const { hidden, shown, by } = ENTRANCES[from];
    const variants: Variants = {
        hidden,
        // A delay, even 0, would replace the one of the cascade.
        shown: {
            ...shown,
            transition: delay === undefined ? by : { ...by, delay },
        },
    };
    return { "data-motion": "reveal", variants } as const;
}

/** Props of a `motion` element that comes in when it gets on screen. */
export function reveal(from?: Entrance, delay?: number) {
    return { ...item(from, delay), ...ON_SCREEN };
}

/** Props of a `motion` element whose `item` children come in one by one. */
export function cascade(stagger = 0.1, delay = 0) {
    const variants: Variants = {
        hidden: {},
        shown: {
            transition: { staggerChildren: stagger, delayChildren: delay },
        },
    };
    return { ...ON_SCREEN, variants };
}
