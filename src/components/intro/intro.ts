import { type Transition, type Variants } from "motion/react";

/** Milliseconds from the first paint: the logo is drawn, the curtain goes up. */
export const CURTAIN_AT = 1250;

/** Slow start, then a long glide. */
export const CURTAIN_EASE = [0.5, 0, 0, 1] as const;

const GLIDE: Transition = { duration: 1.1, ease: CURTAIN_EASE };
const SPRING: Transition = { type: "spring", duration: 1, bounce: 0.35 };

const ARRIVALS = {
    /** Follows the edge of the curtain. */
    rise: { initial: { y: "45vh" }, animate: { y: "0vh" }, by: GLIDE },
    drop: { initial: { y: "-200%" }, animate: { y: "0%" }, by: GLIDE },
    /** Jumps out of the bottom of the hero. */
    surge: { initial: { y: "75%" }, animate: { y: "0%" }, by: SPRING },
    pop: { initial: { scale: 0 }, animate: { scale: 1 }, by: SPRING },
    draw: {
        initial: { clipPath: "inset(0% 100% 0% 0%)" },
        animate: { clipPath: "inset(0% 0% 0% 0%)" },
        by: { duration: 1.6, ease: CURTAIN_EASE },
    },
} satisfies Record<
    string,
    { initial: object; animate: object; by: Transition }
>;

/**
 * Props of a `motion` element that arrives `after` seconds behind the curtain.
 * It has to be inside `Opening`, which gives the start.
 */
export function arrive(how: keyof typeof ARRIVALS, after = 0) {
    const { initial, animate, by } = ARRIVALS[how];
    const variants: Variants = {
        closed: initial,
        open: { ...animate, transition: { ...by, delay: after } },
    };
    return { "data-motion": "intro", variants } as const;
}

/**
 * Runs before the first paint. The opening plays on the first visit and on a
 * reload, but not when coming back from an article nor on a link to a section.
 * If the scripts of the page never start, everything is shown after 6 seconds.
 * The values of `data-intro` are used in globals.css.
 */
export const INTRO_SCRIPT = `(function () {
    var root = document.documentElement;
    try {
        var entry = performance.getEntriesByType("navigation")[0];
        var seen = sessionStorage.getItem("reglo-intro");
        if (location.hash || (seen && entry && entry.type !== "reload"))
            root.dataset.intro = "skip";
        sessionStorage.setItem("reglo-intro", "1");
    } catch (error) {}
    setTimeout(function () {
        if (!root.dataset.intro) root.dataset.intro = "static";
    }, 6000);
})();`;
