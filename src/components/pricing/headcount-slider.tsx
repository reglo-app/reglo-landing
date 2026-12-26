import { useId, type CSSProperties } from "react";

import { HEADCOUNTS, PLANS, planFor } from "@/components/pricing/plans";
import { RollingValue } from "@/components/pricing/rolling-value";
import { cn } from "@/lib/utils";

const LAST = HEADCOUNTS.length - 1;

/** From the first to the last mark: `--start` and `--end` are kept for text. */
const place = (stop: number) =>
    `calc(var(--start) + (100% - var(--start) - var(--end)) * ${stop / LAST})`;

type HeadcountSliderProps = {
    /** Index in `HEADCOUNTS`. */
    stop: number;
    onChange: (stop: number) => void;
};

/**
 * Thick bar with a mark at every stop, taller where a plan starts. A real
 * range input lies, invisible, over the marks: its 2rem thumb is centred on
 * the drawn handle. The marks are borders: browsers round these to whole
 * pixels, so they all look as thick on any screen.
 */
export function HeadcountSlider({ stop, onChange }: HeadcountSliderProps) {
    const id = useId();
    const headcount = HEADCOUNTS[stop];

    return (
        <div className="relative [--end:8.5rem] [--start:1.25rem] sm:[--end:9.5rem] sm:[--start:12rem]">
            <label
                htmlFor={id}
                className="block font-medium max-sm:mb-3 max-sm:text-center max-sm:text-[1.0625rem] sm:pointer-events-none sm:absolute sm:inset-y-0 sm:left-5 sm:z-10 sm:flex sm:items-center sm:text-white"
            >
                Combien êtes-vous&nbsp;?
            </label>
            <div
                className="relative h-14 rounded-2xl bg-green-100 md:h-16"
                style={{ "--place": place(stop) } as CSSProperties}
            >
                <input
                    id={id}
                    type="range"
                    min={0}
                    max={LAST}
                    value={stop}
                    aria-valuetext={`${headcount} salariés, formule ${planFor(headcount).name}`}
                    onChange={(event) => onChange(Number(event.target.value))}
                    className="peer absolute inset-y-0 left-[calc(var(--start)-1rem)] z-20 m-0 h-full w-[calc(100%-var(--start)-var(--end)+2rem)] cursor-grab touch-pan-y appearance-none opacity-0 active:cursor-grabbing [&::-moz-range-thumb]:h-14 [&::-moz-range-thumb]:w-8 [&::-webkit-slider-thumb]:h-14 [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:appearance-none"
                />
                <span className="absolute inset-y-0 left-0 w-[calc(var(--place)+0.5rem)] rounded-l-2xl rounded-r-lg bg-brand-teal outline-offset-2 outline-focus-ring peer-focus-visible:outline-2" />
                {HEADCOUNTS.map((count, index) => (
                    <span
                        key={count}
                        className={cn(
                            "absolute top-1/2 -translate-1/2 border-l-2",
                            PLANS.some((plan) => plan.min === count)
                                ? "h-6"
                                : "h-3",
                            index < stop
                                ? "border-white/40"
                                : "border-brand-teal/40",
                        )}
                        style={{ left: place(index) }}
                    />
                ))}
                <span className="absolute top-1/2 left-(--place) h-8 w-1 -translate-1/2 rounded-full bg-brand-yellow transition-[height] duration-200 peer-hover:h-10 peer-active:h-10 motion-reduce:transition-none" />
                <span
                    aria-hidden="true"
                    className="absolute inset-y-0 right-5 flex items-center text-lg font-semibold tracking-[-0.01em] whitespace-nowrap"
                >
                    <RollingValue>{String(headcount)}</RollingValue>
                    &nbsp;salariés
                </span>
            </div>
        </div>
    );
}
