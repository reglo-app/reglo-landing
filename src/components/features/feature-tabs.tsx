"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

import { FEATURES, type Feature } from "@/components/features/features";
import { Icon } from "@/components/ui/icon";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/**
 * Tabs that move on by themselves every 5 seconds. The bar under the open tab
 * is the timer: picking a tab starts it again from zero. It only waits while
 * the tabs are off screen or used with the keyboard, and does not run at all
 * when the visitor asks for less motion.
 */
export function FeatureTabs({ children }: { children: React.ReactNode }) {
    const id = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [active, setActive] = useState(0);
    const inView = useInView(rootRef);

    const onKeyDown = (event: KeyboardEvent) => {
        const last = FEATURES.length - 1;
        const target = {
            ArrowRight: active === last ? 0 : active + 1,
            ArrowDown: active === last ? 0 : active + 1,
            ArrowLeft: active === 0 ? last : active - 1,
            ArrowUp: active === 0 ? last : active - 1,
            Home: 0,
            End: last,
        }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        setActive(target);
        tabRefs.current[target]?.focus();
    };

    return (
        <div
            ref={rootRef}
            data-paused={!inView || undefined}
            className="group/tabs grid gap-x-16 xl:grid-cols-[31fr_40fr]"
        >
            <div className="flex flex-col xl:justify-between">
                {children}
                <div
                    role="tablist"
                    aria-label="Ce que fait Réglo"
                    onKeyDown={onKeyDown}
                    className="mt-7 flex gap-2.5 sm:mx-auto sm:w-full sm:max-w-[50rem] md:mt-10 xl:mx-0 xl:flex-col xl:gap-0"
                >
                    {FEATURES.map((feature, index) => (
                        <Tab
                            key={feature.key}
                            ref={(element) => {
                                tabRefs.current[index] = element;
                            }}
                            id={`${id}-tab-${feature.key}`}
                            panelId={`${id}-panel-${feature.key}`}
                            feature={feature}
                            selected={index === active}
                            onPick={() => setActive(index)}
                            onTimeUp={() =>
                                setActive((index + 1) % FEATURES.length)
                            }
                        />
                    ))}
                </div>
            </div>

            {/* The panels share one cell, over the same green background: only
                the screenshots change. */}
            <div className="mt-5 grid sm:mx-auto sm:w-full sm:max-w-[50rem] xl:mx-0 xl:mt-0 xl:max-w-none">
                <div
                    aria-hidden="true"
                    className={cn(STAGE, "bg-green-panel self-end")}
                >
                    <Curve />
                </div>
                {FEATURES.map((feature, index) => (
                    <div
                        key={feature.key}
                        role="tabpanel"
                        id={`${id}-panel-${feature.key}`}
                        aria-labelledby={`${id}-tab-${feature.key}`}
                        className={cn(
                            "relative col-start-1 row-start-1 flex flex-col justify-between transition-[opacity,visibility] motion-reduce:transition-none",
                            // The old screenshots leave before the new ones come.
                            index === active
                                ? "delay-150 duration-400"
                                : "invisible opacity-0 duration-200",
                        )}
                    >
                        <p className="mb-6 text-[1.0625rem] leading-normal text-pretty text-green-600 xl:sr-only">
                            {feature.text}
                        </p>
                        <div className={STAGE}>
                            <AppScreen
                                screen={feature.screen}
                                shown={index === active}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * Same proportions as in the design, so the places in % stay right. The thin
 * border keeps the edge of the light screens readable on the white page.
 */
const STAGE =
    "relative col-start-1 row-start-1 aspect-[350/440] w-full overflow-hidden rounded-[1.25rem] sm:aspect-[800/660] xl:rounded-3xl after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-brand-teal/15";

type TabProps = {
    ref: React.Ref<HTMLButtonElement>;
    id: string;
    panelId: string;
    feature: Feature;
    selected: boolean;
    onPick: () => void;
    onTimeUp: () => void;
};

function Tab({
    ref,
    id,
    panelId,
    feature,
    selected,
    onPick,
    onTimeUp,
}: TabProps) {
    return (
        <button
            ref={ref}
            type="button"
            role="tab"
            id={id}
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={onPick}
            className="group/tab relative flex min-h-12 grow flex-col items-start rounded-lg text-left xl:py-5"
        >
            <span className="flex items-center gap-3.5 text-lg font-semibold tracking-[-0.01em] whitespace-nowrap text-green-600 transition-[color,opacity] duration-300 group-hover/tab:text-brand-teal group-aria-selected/tab:text-brand-teal max-[22.5rem]:text-base max-xl:pt-2 xl:text-2xl xl:text-brand-teal xl:opacity-62 xl:group-hover/tab:opacity-100 xl:group-aria-selected/tab:opacity-100">
                <Icon icon={feature.icon} className="size-6 max-xl:hidden" />
                {feature.label}
            </span>
            {/* Beside the illustration, the text unfolds under its title. Screen
                readers get it from the panel. */}
            <span
                aria-hidden="true"
                className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-(--ease-shrink) group-aria-selected/tab:grid-rows-[1fr] group-aria-selected/tab:opacity-100 motion-reduce:transition-none max-xl:hidden"
            >
                <span className="min-h-0 overflow-hidden">
                    <span className="block max-w-[31rem] pt-2.5 text-[1.0625rem] leading-normal text-pretty text-green-600">
                        {feature.text}
                    </span>
                </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 h-[0.1875rem] overflow-hidden rounded-full bg-line transition-[height] duration-300 xl:h-px xl:group-aria-selected/tab:h-[0.1875rem]">
                {selected && (
                    <span
                        data-testid="progress"
                        onAnimationEnd={onTimeUp}
                        className="block h-full origin-left rounded-full bg-brand-teal animate-tab-timer group-has-focus-visible/tabs:[animation-play-state:paused] group-data-paused/tabs:[animation-play-state:paused] motion-reduce:animate-none"
                    />
                )}
            </span>
        </button>
    );
}

/**
 * Page of the application in a translucent white frame, cut by the right and
 * bottom edges of the illustration.
 */
function AppScreen({
    screen: { alt, desktop, mobile },
    shown,
}: {
    screen: Feature["screen"];
    shown: boolean;
}) {
    return (
        <div
            className={cn(
                "absolute top-[11%] left-[14%] w-[72%] overflow-hidden rounded-t-2xl shadow-capture ring-[0.4375rem] ring-white/30 transition-transform duration-700 ease-(--ease-shrink) motion-reduce:transition-none sm:top-[13%] sm:left-[8%] sm:w-[101%] sm:rounded-tr-none sm:ring-[0.625rem]",
                !shown && "translate-y-8",
            )}
        >
            <Image
                src={desktop}
                alt={alt}
                sizes="(min-width: 1150px) 620px, 800px"
                className="h-auto w-full max-sm:hidden"
            />
            <Image
                src={mobile}
                alt={alt}
                sizes="70vw"
                className="h-auto w-full sm:hidden"
            />
        </div>
    );
}

/** Ribbon of the brand, passing behind the screen. */
function Curve() {
    return (
        <svg
            viewBox="0 0 880 312"
            preserveAspectRatio="none"
            fill="none"
            className="absolute top-[4%] -left-[8.6%] h-[27.7%] w-[117%] overflow-visible stroke-mint sm:top-[4%] sm:-left-[5%] sm:h-[47.3%] sm:w-[110%]"
        >
            <path
                d="M0 311.982C170 291.982 190 -28.018 400 1.982C610 31.982 520 471.982 880 241.982"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                className="stroke-[1.125rem] sm:stroke-[1.75rem]"
            />
        </svg>
    );
}
