import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/** Light white edge inside the filled buttons (same as in the application). */
const FILLED_EDGE = "inset-ring-2 inset-ring-white/25";

const buttonVariants = cva(
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-(--radius-button) px-5 text-lg font-medium whitespace-nowrap transition-[color,background-color,filter] duration-400 ease-out select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: `bg-brand-gradient text-white hover:brightness-90 ${FILLED_EDGE}`,
                highlight: `bg-brand-yellow text-brand-teal hover:brightness-95 ${FILLED_EDGE}`,
                // Secondary action on white.
                outline:
                    "border border-line-strong bg-white text-brand-teal hover:bg-green-50",
                // Secondary action on a green panel.
                glass: "border border-white/30 bg-white/6 text-white hover:bg-white/15",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Button({
    className,
    variant,
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : "button";

    return (
        <Comp
            className={cn(buttonVariants({ variant }), className)}
            {...props}
        />
    );
}

export { Button, buttonVariants };
