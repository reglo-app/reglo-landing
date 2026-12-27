"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
    ArrowRight02Icon,
    MinusSignIcon,
    PlusSignIcon,
} from "@hugeicons/core-free-icons";

import { PANELS, type Panel } from "@/components/benefits/panels";
import { ReportSheet } from "@/components/benefits/report-sheet";
import { item, type Entrance } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/** Same width as the `xl` breakpoint, where the panels are side by side. */
const SIDE_BY_SIDE = "(min-width: 71.875rem)";

/** The side panels come from their side, the middle one from below. */
const ENTRANCES = ["left", "below", "right"] as const;

/** Crossing a panel on the way to another one does not open it. */
const HOVER_DELAY_MS = 80;

/**
 * Three panels, one open at a time. Side by side from `xl`, where a panel
 * widens under the mouse; stacked below, where it unfolds on tap and can also
 * be closed. The buttons always work, for touch screens and the keyboard.
 */
export function BenefitPanels() {
    const [open, setOpen] = useState<Panel["key"] | null>("support");
    const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(hoverTimer.current), []);

    const openOnHover = (event: PointerEvent, key: Panel["key"]) => {
        clearTimeout(hoverTimer.current);
        if (
            event.pointerType === "mouse" &&
            window.matchMedia(SIDE_BY_SIDE).matches
        ) {
            hoverTimer.current = setTimeout(() => setOpen(key), HOVER_DELAY_MS);
        }
    };

    return (
        <div className="@container relative mx-auto max-w-[86rem]">
            {/* Share of the row of a closed and of an open panel. The faces use
                the final widths, so the text does not reflow while moving. */}
            <div className="flex flex-col gap-3 [--closed:calc((100cqw-2rem)*0.2016)] [--open:calc((100cqw-2rem)*0.5968)] xl:h-[31rem] xl:flex-row xl:gap-4">
                {PANELS.map((panel, index) => (
                    <PanelCard
                        key={panel.key}
                        panel={panel}
                        from={ENTRANCES[index]}
                        open={open === panel.key}
                        onHover={(event) => openOnHover(event, panel.key)}
                        onLeave={() => clearTimeout(hoverTimer.current)}
                        onOpen={() => setOpen(panel.key)}
                        onClose={() => setOpen(null)}
                    />
                ))}
            </div>
        </div>
    );
}

const MOVE = "duration-600 ease-(--ease-shrink) motion-reduce:transition-none";

/** A face folds with its grid row when stacked, and only fades from `xl`. */
const FACE = `grid transition-[grid-template-rows,opacity] ${MOVE} xl:absolute xl:inset-y-0 xl:left-0 xl:grid-rows-[1fr]`;
const VISIBLE = "grid-rows-[1fr] xl:delay-150";
const HIDDEN = "grid-rows-[0fr] opacity-0 xl:duration-200";

type PanelCardProps = {
    panel: Panel;
    from: Entrance;
    open: boolean;
    onHover: (event: PointerEvent) => void;
    onLeave: () => void;
    onOpen: () => void;
    onClose: () => void;
};

function PanelCard({
    panel,
    from,
    open,
    onHover,
    onLeave,
    onOpen,
    onClose,
}: PanelCardProps) {
    const id = useId();
    const titleRef = useRef<HTMLHeadingElement>(null);
    const openerRef = useRef<HTMLButtonElement>(null);
    const { title, person, photo, text, action } = panel;

    // The button that was used disappears with its face: the focus goes to
    // the other face, once it can receive it.
    const moveFocus = (target: React.RefObject<HTMLElement | null>) =>
        requestAnimationFrame(() =>
            target.current?.focus({ preventScroll: true }),
        );

    return (
        <motion.article
            {...item(from)}
            aria-labelledby={`${id}-title`}
            onPointerEnter={onHover}
            onPointerLeave={onLeave}
            className={cn(
                "relative cursor-pointer overflow-hidden rounded-[1.25rem] text-brand-teal transition-[width] **:focus-visible:outline-brand-teal xl:grow xl:rounded-3xl",
                MOVE,
                open ? "xl:w-(--open)" : "xl:w-(--closed)",
                panel.colorClass,
            )}
        >
            <div
                inert={open}
                className={cn(FACE, "xl:w-(--closed)", open ? HIDDEN : VISIBLE)}
            >
                <button
                    ref={openerRef}
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => {
                        onOpen();
                        moveFocus(titleRef);
                    }}
                    className="group/open min-h-0 overflow-hidden rounded-[inherit] text-left outline-offset-[-0.375rem]!"
                >
                    <span className="flex items-center gap-3 px-5 py-4 max-[22.5rem]:gap-2 max-[22.5rem]:px-4 xl:h-full xl:flex-wrap xl:content-between xl:justify-between xl:p-5">
                        {photo ? (
                            <Image
                                src={photo.avatar}
                                alt=""
                                className="size-14 rounded-full bg-white max-[22.5rem]:size-11 xl:size-[5.25rem] xl:self-start"
                            />
                        ) : (
                            <span
                                aria-hidden="true"
                                className="text-[2.25rem] leading-none font-black xl:self-start xl:text-[4.5rem]"
                            >
                                50h
                            </span>
                        )}
                        <span className="flex min-w-0 flex-1 flex-col gap-3 xl:order-1 xl:basis-full">
                            <span className="text-[1.0625rem] leading-tight font-semibold tracking-[-0.01em] max-[22.5rem]:text-[0.9375rem] xl:text-[1.375rem] xl:leading-[1.22]">
                                {title}
                            </span>
                            {person && (
                                <Person {...person} className="max-xl:hidden" />
                            )}
                        </span>
                        <ToggleIcon icon={PlusSignIcon} turns />
                    </span>
                </button>
            </div>

            <div
                id={id}
                inert={!open}
                className={cn(FACE, "xl:w-(--open)", open ? VISIBLE : HIDDEN)}
            >
                <div className="relative min-h-0 overflow-hidden">
                    <div className="flex flex-col items-start gap-4 md:h-full px-5 pt-5 md:max-w-[29rem] md:px-7 md:py-7 xl:max-w-[27rem] xl:justify-between xl:p-9">
                        <div className="flex w-full flex-col gap-4">
                            <h3
                                ref={titleRef}
                                id={`${id}-title`}
                                tabIndex={-1}
                                className="text-[1.625rem] leading-[1.18] font-semibold tracking-[-0.01em] outline-none max-md:pr-14 md:w-[21rem] xl:w-[26rem] xl:text-[2.125rem]"
                            >
                                {title}
                            </h3>
                            {person && <Person {...person} />}
                            {!photo && <HoursGained />}
                        </div>
                        <div className="flex w-full flex-col gap-4 md:items-start xl:gap-6">
                            <p
                                className={cn(
                                    "text-[1.0625rem] leading-normal text-pretty xl:text-lg",
                                    photo
                                        ? "md:max-w-[21rem] xl:max-w-[23.5rem]"
                                        : "md:max-w-[19.5rem] xl:max-w-[20rem]",
                                )}
                            >
                                {text}
                            </p>
                            <Button asChild>
                                <a href={action.href}>
                                    {action.label}
                                    <Icon icon={ArrowRight02Icon} />
                                </a>
                            </Button>
                        </div>
                    </div>
                    <div className="relative mt-4 h-[14.5rem] overflow-hidden md:pointer-events-none md:absolute md:inset-0 md:mt-0 md:h-auto">
                        {photo ? (
                            <Image
                                src={photo.portrait}
                                alt=""
                                sizes="(min-width: 1150px) 420px, 330px"
                                className={cn(
                                    "absolute w-auto max-w-none max-md:top-0 md:bottom-0",
                                    photo.portraitClass,
                                )}
                            />
                        ) : (
                            <ReportSheet
                                raised={open}
                                className="absolute top-5 left-1/2 w-[17rem] -translate-x-1/2 md:top-[4.5rem] md:right-18 md:left-auto md:translate-x-0 xl:top-[6.75rem] xl:right-7 xl:w-[min(19.5rem,calc(var(--open)-26rem))]"
                            />
                        )}
                    </div>
                    <button
                        type="button"
                        aria-label={`Fermer : ${title}`}
                        aria-controls={id}
                        aria-expanded={open}
                        onClick={() => {
                            onClose();
                            moveFocus(openerRef);
                        }}
                        className="absolute top-5 right-5 rounded-full xl:hidden"
                    >
                        <ToggleIcon icon={MinusSignIcon} />
                    </button>
                </div>
            </div>
        </motion.article>
    );
}

function Person({
    name,
    job,
    className,
}: {
    name: string;
    job: string;
    className?: string;
}) {
    return (
        <span
            className={cn(
                "flex flex-col gap-0.5 text-[0.9375rem] leading-[1.3]",
                className,
            )}
        >
            <span className="text-base font-bold">{name}</span>
            <span>{job}</span>
        </span>
    );
}

function HoursGained() {
    return (
        <p className="flex items-baseline gap-2 text-lg font-semibold whitespace-nowrap max-[22.5rem]:gap-1.5 max-[22.5rem]:text-base md:flex-wrap md:gap-x-3 xl:mt-3 xl:text-[1.375rem]">
            <span className="font-medium md:basis-full">jusqu’à</span>{" "}
            <span className="text-[min(21vw,5.25rem)] leading-[0.95] font-black tracking-[-0.02em] max-[22.5rem]:text-[3.25rem] xl:text-[7.5rem]">
                50h
            </span>{" "}
            <span>gagnées</span>
        </p>
    );
}

function ToggleIcon({
    icon,
    turns = false,
}: {
    icon: typeof PlusSignIcon;
    turns?: boolean;
}) {
    return (
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white xl:self-start">
            <Icon
                icon={icon}
                className={cn(
                    "size-[1.375rem]",
                    turns &&
                        "transition-transform duration-400 ease-out group-hover/open:rotate-90 motion-reduce:transition-none",
                )}
            />
        </span>
    );
}
