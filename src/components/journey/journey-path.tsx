"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { STEPS } from "@/components/journey/steps";
import { cn } from "@/lib/utils";

/** Left edge of each step, in % of the list. */
const PHONE = [0, 12, 0, 12];
const WIDE = [34, 0, 46, 10];

/**
 * Line through the numbers, one row of 100 units between two of them: a wide
 * S that turns a little later than halfway, to go round the text on its way.
 */
const line = (places: number[]) =>
    places
        .slice(1)
        .reduce(
            (path, x, i) =>
                `${path}C${places[i]} ${i * 100 + 74} ${x} ${i * 100 + 50} ${x} ${(i + 1) * 100}`,
            `M${places[0]} 0`,
        );

/**
 * The four steps, joined by a line that draws itself down to three quarters of
 * the window while the page scrolls. Each step appears when the line gets to
 * its number. Without script or with reduced motion, everything is there from
 * the start.
 */
export function JourneyPath() {
    const listRef = useRef<HTMLOListElement>(null);

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const steps = Array.from(
            list.querySelectorAll<HTMLElement>("[data-step]"),
        );
        let frame = 0;

        const update = () => {
            frame = 0;
            const height = window.innerHeight;
            // Never closer than 14rem to the bottom: the last step must show
            // on a tall window too.
            const reach = Math.max(height * 0.75, height - 224);
            const drawn = reach - list.getBoundingClientRect().top;
            list.style.setProperty("--drawn", `${Math.round(drawn)}px`);
            for (const step of steps) {
                if (step.getBoundingClientRect().top < reach) {
                    step.dataset.step = "reached";
                } else if (step.dataset.step === "") {
                    step.dataset.step = "ahead";
                }
            }
        };
        const onChange = () => {
            frame ||= requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onChange, { passive: true });
        window.addEventListener("resize", onChange);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onChange);
            window.removeEventListener("resize", onChange);
        };
    }, []);

    return (
        <ol
            ref={listRef}
            className="relative mx-auto mt-24 max-w-[66rem] [--row:21rem] max-[22.5rem]:[--row:25rem] md:mt-32 md:[--row:32rem]"
        >
            <Line places={PHONE} className="md:hidden" />
            <Line places={WIDE} className="max-md:hidden" />
            {STEPS.map(({ title, text, tags }, index) => (
                <li
                    key={title}
                    style={
                        {
                            "--phone": `${PHONE[index]}%`,
                            "--wide": `${WIDE[index]}%`,
                        } as CSSProperties
                    }
                    className="relative ml-(--phone) not-last:h-(--row) md:ml-(--wide)"
                >
                    <div
                        data-step=""
                        className="group/step flex gap-4 transition-[opacity,filter,translate] duration-700 ease-(--ease-shrink) data-[step=ahead]:translate-y-6 data-[step=ahead]:opacity-0 data-[step=ahead]:blur-md md:gap-6"
                    >
                        <span
                            aria-hidden="true"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow font-display text-xl font-black text-brand-teal shadow-[0_0_0_0.375rem_rgba(242,222,5,0.18)] transition-transform delay-150 duration-700 ease-(--ease-shrink) group-data-[step=ahead]/step:scale-50 md:size-13 md:text-2xl"
                        >
                            {index + 1}
                        </span>
                        <div className="pt-1">
                            <h3 className="font-display text-[1.75rem] leading-[1.25] font-black tracking-[-0.01em] uppercase max-[22.5rem]:text-2xl md:text-4xl md:leading-[1.2] xl:text-[2.5rem] xl:leading-[1.1]">
                                {title}
                            </h3>
                            <p className="mt-2 max-w-[29rem] text-[1.0625rem] leading-normal text-pretty md:mt-3 md:text-lg">
                                {text}
                            </p>
                            <ul className="mt-3.5 flex flex-wrap gap-2 md:mt-4">
                                {tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded-full border border-white/25 bg-brand-teal/30 px-3 py-1 text-sm leading-[1.4] font-medium md:px-3.5"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </li>
            ))}
        </ol>
    );
}

/** The line, starting above the first number and fading out at its tip. */
function Line({ places, className }: { places: number[]; className: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-y-0 left-5.5 w-full md:left-6.5",
                className,
            )}
        >
            <span
                style={{ left: `${places[0]}%` }}
                className="absolute bottom-full h-16 w-[0.125rem] -translate-x-1/2 bg-linear-to-t from-white to-transparent"
            />
            {/* Wider than the list: a mask also cuts what overflows. */}
            <div className="absolute inset-y-0 -inset-x-2 mask-[linear-gradient(#000_calc(var(--drawn,200%)-5rem),transparent_var(--drawn,200%))] px-2">
                <svg
                    viewBox={`0 0 100 ${(places.length - 1) * 100}`}
                    preserveAspectRatio="none"
                    fill="none"
                    className="mt-5.5 h-[calc(var(--row)*3)] w-full overflow-visible stroke-white md:mt-6.5"
                >
                    <path
                        d={line(places)}
                        vectorEffect="non-scaling-stroke"
                        className="stroke-[0.125rem]"
                    />
                </svg>
            </div>
        </div>
    );
}
