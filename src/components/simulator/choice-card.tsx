import { Tick02Icon } from "@hugeicons/core-free-icons";

import { Icon, type IconSvg } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type ChoiceCardProps = {
    type: "checkbox" | "radio";
    name: string;
    label: string;
    description?: string;
    icon?: IconSvg;
    /** Icon above the text from `md`, for a few choices with a description. */
    tall?: boolean;
    checked: boolean;
    onChange: () => void;
};

/** Checkbox or radio drawn as a card (same look as the app's onboarding). */
export function ChoiceCard({
    type,
    name,
    label,
    description,
    icon,
    tall = false,
    checked,
    onChange,
}: ChoiceCardProps) {
    return (
        <label
            className={cn(
                "group/choice relative flex cursor-pointer items-center gap-3 rounded-xl border border-line-strong bg-white transition-colors duration-200 hover:bg-green-50/60",
                "has-checked:border-green-700 has-checked:bg-green-100 has-checked:inset-ring has-checked:inset-ring-green-700",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring",
                tall
                    ? "p-3.5 md:flex-col md:items-start md:gap-3.5 md:p-6"
                    : "px-3.5 py-2.5 md:py-3.5",
            )}
        >
            <input
                type={type}
                name={name}
                checked={checked}
                onChange={onChange}
                className="sr-only"
            />
            {icon && (
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[0.625rem] bg-green-50 text-brand-teal transition-colors duration-200 group-has-checked/choice:bg-white md:rounded-xl">
                    <Icon icon={icon} className="size-6" />
                </span>
            )}
            <span
                className={cn(
                    "flex min-w-0 flex-1 flex-col gap-0.5",
                    tall && "md:gap-2",
                )}
            >
                <span
                    className={cn(
                        "text-[1.0625rem] leading-[1.3] font-semibold text-brand-teal",
                        tall && "md:text-xl",
                    )}
                >
                    {label}
                </span>
                {description && (
                    <span
                        className={cn(
                            "text-sm leading-[1.35] text-green-600",
                            tall && "md:text-base",
                        )}
                    >
                        {description}
                    </span>
                )}
            </span>
            <span
                aria-hidden="true"
                className={cn(
                    "flex size-[1.375rem] shrink-0 items-center justify-center border-[1.5px] border-line-strong bg-white text-white transition-colors duration-200 group-has-checked/choice:border-green-700 group-has-checked/choice:bg-green-700",
                    type === "radio" ? "rounded-full" : "rounded-sm",
                    tall && "md:absolute md:top-6 md:right-6",
                )}
            >
                <Icon
                    icon={Tick02Icon}
                    strokeWidth={3}
                    className="size-[0.9375rem]"
                />
            </span>
        </label>
    );
}
