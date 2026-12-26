"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";

import {
    TESTIMONIALS,
    type Testimonial,
} from "@/components/testimonials/testimonials";
import { Icon, type IconSvg } from "@/components/ui/icon";
import { useInView } from "@/hooks/use-in-view";
import { DOMAINS, type Domain } from "@/lib/domains";
import { cn } from "@/lib/utils";

/** Angle between two cards of the fan. */
const STEP_DEGREES = 16;

/** Cards seen on each side. The next ones are hidden, ready to come in. */
const VISIBLE_SIDES = 2;

/** Shorter moves of the finger are taps. */
const SWIPE_PX = 40;

const CARD_COLORS: Record<Domain["key"], string> = {
    quality: "bg-brand-teal text-white",
    hygiene: "bg-white text-brand-teal",
    safety: "bg-yellow-200 text-brand-teal",
    environment: "bg-green-100 text-brand-teal",
};

/** Place of a card around the active one, on a loop: ..., -1, 0, 1, ... */
function offsetFrom(active: number, index: number) {
    const count = TESTIMONIALS.length;
    const forward = (index - active + count) % count;
    return forward > count / 2 ? forward - count : forward;
}

/**
 * Cards held like a fan: they all turn around the same point, far below. It
 * opens when it gets on screen. The
 * side cards and the swipe are shortcuts, the two buttons always work.
 */
export function TestimonialFan() {
    const [active, setActive] = useState(0);
    const pressed = useRef<{ x: number; offset: number }>(undefined);
    const listRef = useRef<HTMLUListElement>(null);
    const open = useInView(listRef);

    const move = (step: 1 | -1) =>
        setActive(
            (current) =>
                (current + step + TESTIMONIALS.length) % TESTIMONIALS.length,
        );

    // One place for the tap and the swipe: a swipe also ends with a click,
    // which would move the cards a second time.
    const press = (event: PointerEvent, offset: number) => {
        if (event.button === 0) pressed.current = { x: event.clientX, offset };
    };
    const release = (event: PointerEvent) => {
        if (!pressed.current) return;
        const { x, offset } = pressed.current;
        pressed.current = undefined;
        const distance = event.clientX - x;
        if (Math.abs(distance) > SWIPE_PX) move(distance < 0 ? 1 : -1);
        else if (offset !== 0) move(offset > 0 ? 1 : -1);
    };

    return (
        <div role="group" aria-roledescription="carrousel" aria-label="Avis">
            <ul
                aria-live="polite"
                ref={listRef}
                onPointerUp={release}
                onPointerCancel={() => {
                    pressed.current = undefined;
                }}
                className="relative isolate mx-auto h-[25rem] w-full max-w-[18.5rem] touch-pan-y select-none md:h-[28rem] md:max-w-[22.5rem]"
            >
                {TESTIMONIALS.map((testimonial, index) => {
                    const offset = offsetFrom(active, index);
                    const distance = Math.abs(offset);
                    return (
                        <li
                            key={testimonial.quote}
                            aria-hidden={offset !== 0}
                            onPointerDown={(event) => press(event, offset)}
                            style={{
                                rotate: `${open ? offset * STEP_DEGREES : 0}deg`,
                                zIndex: TESTIMONIALS.length - distance,
                            }}
                            className={cn(
                                "absolute inset-0 origin-[50%_360%] rounded-3xl bg-brand-blue md:rounded-4xl transition-[rotate,opacity] duration-800 ease-(--ease-shrink) motion-reduce:transition-none",
                                offset !== 0 && "cursor-pointer",
                                distance === 1 &&
                                    "*:opacity-50 hover:*:opacity-75",
                                distance === 2 &&
                                    "*:opacity-25 hover:*:opacity-45",
                                distance > VISIBLE_SIDES &&
                                    "pointer-events-none opacity-0",
                            )}
                        >
                            <TestimonialCard {...testimonial} />
                        </li>
                    );
                })}
            </ul>
            <div className="mt-8 flex justify-center gap-3 md:mt-10">
                <ArrowButton
                    icon={ArrowLeft02Icon}
                    label="Avis précédent"
                    onClick={() => move(-1)}
                />
                <ArrowButton
                    icon={ArrowRight02Icon}
                    label="Avis suivant"
                    onClick={() => move(1)}
                />
            </div>
        </div>
    );
}

function TestimonialCard({ quote, job, sector, domain }: Testimonial) {
    const { icon, discClass } = DOMAINS.find(({ key }) => key === domain)!;

    return (
        <figure
            className={cn(
                "flex h-full flex-col justify-between rounded-3xl p-6 transition-opacity duration-800 md:rounded-4xl md:p-8",
                CARD_COLORS[domain],
            )}
        >
            <blockquote className="text-[min(6.6vw,1.625rem)] leading-[1.25] font-medium tracking-[-0.01em] text-pretty md:text-[2rem] md:leading-[1.22]">
                «&nbsp;{quote}&nbsp;»
            </blockquote>
            <figcaption className="flex items-center gap-3.5">
                <span
                    className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-white",
                        discClass,
                    )}
                >
                    <Icon icon={icon} className="size-5.5" />
                </span>
                <span className="leading-[1.3]">
                    <span className="block text-[1.0625rem] font-semibold">
                        {job}
                    </span>
                    {sector}
                </span>
            </figcaption>
        </figure>
    );
}

function ArrowButton({
    icon,
    label,
    onClick,
}: {
    icon: IconSvg;
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="flex size-13 items-center justify-center rounded-full bg-white/55 text-brand-teal transition-colors duration-300 hover:bg-brand-teal hover:text-white"
        >
            <Icon icon={icon} className="size-6" />
        </button>
    );
}
