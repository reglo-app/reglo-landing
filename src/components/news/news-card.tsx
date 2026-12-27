import { type ReactNode } from "react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import * as motion from "motion/react-client";

import { item as entrance, type Entrance } from "@/components/motion/reveal";
import { type NewsItem } from "@/components/news/news";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type NewsCardProps = {
    item: NewsItem;
    /** Side it comes from when the section gets on screen. */
    from: Entrance;
    /** Anchor, for a link that leads straight to the card. */
    id?: string;
    /** The interview: large, white text on green. */
    featured?: boolean;
    /** Decorative picture, placed by the caller. */
    children: ReactNode;
    className?: string;
};

/**
 * The link covers the whole card. The button is inside the link, not the link
 * itself: its hover filter would shrink the covered area to the button.
 */
export function NewsCard({
    item,
    from,
    id,
    featured = false,
    children,
    className,
}: NewsCardProps) {
    const { type, icon, title, action } = item;

    return (
        <motion.article
            {...entrance(from)}
            id={id}
            className={cn(
                "group/news @container relative scroll-mt-6 isolate flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6 lg:p-7 xl:rounded-4xl xl:p-9",
                featured && "on-dark text-white",
                className,
            )}
        >
            {children}
            <p className="flex w-fit items-center gap-2 rounded-full bg-white py-2 pr-4 pl-3 text-[0.9375rem] leading-[1.3] font-medium text-brand-teal">
                <Icon icon={icon} className="size-[1.125rem]" />
                {type}
            </p>
            <div
                className={cn(
                    "mt-auto flex flex-col items-start",
                    featured ? "gap-4 lg:gap-6" : "gap-4 pt-8 lg:gap-5",
                )}
            >
                <h3
                    className={cn(
                        "font-semibold tracking-[-0.01em] text-balance",
                        featured
                            ? "text-[1.75rem] leading-[1.18] md:max-w-[24rem] lg:max-w-[19rem] lg:text-[2rem] xl:max-w-[27rem] xl:text-[2.5rem]"
                            : "text-2xl leading-[1.18] max-[22.5rem]:text-xl @min-[22rem]:max-w-[60%] xl:text-[1.625rem]",
                    )}
                >
                    {title}
                </h3>
                <a
                    href={action.href}
                    className="rounded-(--radius-button) after:absolute after:inset-0 max-sm:w-full"
                >
                    <Button
                        asChild
                        variant={featured ? "highlight" : "default"}
                        className="group-hover/news:brightness-92 max-sm:w-full"
                    >
                        <span>
                            {action.label}
                            {featured && <Icon icon={ArrowRight02Icon} />}
                        </span>
                    </Button>
                </a>
            </div>
        </motion.article>
    );
}
