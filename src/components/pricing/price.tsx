import { RollingValue } from "@/components/pricing/rolling-value";

/** Large amount with a raised euro sign, and what it covers beside it. */
export function Price({ amount, note }: { amount: number; note: string }) {
    return (
        <p className="flex items-baseline gap-2 whitespace-nowrap max-lg:flex-col max-lg:items-end max-lg:gap-1 lg:mt-12">
            <span className="flex items-start text-[2.25rem] leading-[0.8] font-semibold tracking-[-0.05em] lg:text-[4.5rem] xl:text-[5.25rem]">
                <RollingValue>{String(amount)}</RollingValue>
                <span className="ml-[0.12em] text-[0.5em] leading-[0.85] font-medium">
                    &nbsp;€
                </span>
            </span>
            <span className="text-sm lg:text-lg">{note}</span>
        </p>
    );
}
