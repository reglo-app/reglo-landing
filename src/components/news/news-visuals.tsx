import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

/**
 * Both pictures sit in the top right corner of a narrow card, and grow on the
 * right of the text when the card is wide enough. They straighten up a little
 * when the card is hovered.
 */
const PLACE =
    "absolute -z-10 transition-[rotate,translate] duration-700 ease-(--ease-shrink) motion-reduce:transition-none";

/** Cover of the guide, with the edge of its pages. */
export function GuideCover() {
    return (
        <div
            aria-hidden="true"
            className={cn(
                PLACE,
                "@container/cover top-5 right-6 aspect-[3/4] w-20 rotate-8 group-hover/news:translate-y-1.5 group-hover/news:rotate-4 @min-[22rem]:top-auto @min-[22rem]:right-[5%] @min-[22rem]:-bottom-[9%] @min-[22rem]:w-[36%] @min-[22rem]:group-hover/news:-translate-y-2",
            )}
        >
            <span className="absolute inset-y-[1.5%] left-[3%] w-full rounded-[6%/4.5%] bg-green-200" />
            <span className="absolute inset-y-[1%] left-[1.5%] w-full rounded-[6%/4.5%] bg-white" />
            <span className="absolute inset-0 flex flex-col gap-[16cqw] overflow-hidden rounded-[6%/4.5%] bg-brand-teal p-[11%] text-white">
                <span className="absolute inset-y-0 left-0 w-[4.5%] bg-white/12" />
                <Logo className="h-auto w-[26cqw] text-brand-yellow xl:w-[26cqw]" />
                <span className="font-display text-[14.5cqw] leading-[1.05] font-black uppercase">
                    Premiers pas QHSE
                </span>
            </span>
        </div>
    );
}

const DAYS = Array.from({ length: 20 }, (_, index) => index);
const MARKED_DAY = 12;

/** Page of a calendar with one marked day. */
export function CalendarPage() {
    return (
        <div
            aria-hidden="true"
            className={cn(
                PLACE,
                "@container/page top-5 right-5 w-[5.5rem] -rotate-6 group-hover/news:-rotate-2 @min-[22rem]:top-auto @min-[22rem]:right-[6%] @min-[22rem]:bottom-[14%] @min-[22rem]:w-[34%] @min-[22rem]:group-hover/news:-translate-y-1.5",
            )}
        >
            <span className="flex h-[21cqw] items-center justify-around rounded-t-[9cqw] bg-brand-teal px-[18cqw]">
                <span className="size-[6cqw] rounded-full bg-green-200" />
                <span className="size-[6cqw] rounded-full bg-green-200" />
            </span>
            <span className="grid grid-cols-5 gap-[5.5cqw] rounded-b-[9cqw] bg-white p-[10cqw]">
                {DAYS.map((day) => (
                    <span
                        key={day}
                        className={cn(
                            "aspect-square rounded-[28%]",
                            day === MARKED_DAY
                                ? "scale-135 bg-brand-yellow"
                                : "bg-green-100",
                        )}
                    />
                ))}
            </span>
        </div>
    );
}
