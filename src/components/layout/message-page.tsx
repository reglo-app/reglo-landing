import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type MessagePageProps = {
    /** One entry per line. */
    title: string[];
    children: ReactNode;
    /** Shown after the button that leads to the home page. */
    actions?: ReactNode;
    /** Leans the logo, when something went wrong. */
    tilted?: boolean;
};

/** Page with a single message, on the green of the footer. */
export function MessagePage({
    title,
    children,
    actions,
    tilted = false,
}: MessagePageProps) {
    return (
        <main className="on-dark bg-green-dusk flex min-h-dvh flex-col items-center justify-center px-5 py-12 text-center text-white">
            <Link
                href="/"
                aria-label="Réglo, accueil"
                className={cn(
                    "bg-logo-tile flex size-20 items-center justify-center rounded-[1.375rem] xl:size-24 xl:rounded-[1.625rem]",
                    tilted && "-rotate-12",
                )}
            >
                <Logo className="w-[58%] drop-shadow-md xl:w-[58%]" />
            </Link>
            <h1 className="mt-10 font-display text-[min(9vw,4rem)] leading-[1.12] font-black tracking-[-0.01em] uppercase">
                {title.map((line) => (
                    <span key={line} className="block">
                        {line}{" "}
                    </span>
                ))}
            </h1>
            <p className="mt-6 max-w-[27rem] text-lg leading-normal text-balance xl:text-xl xl:leading-normal">
                {children}
            </p>
            <div className="mt-9 flex gap-3 max-sm:w-full max-sm:max-w-[26.25rem] max-sm:flex-col sm:gap-4">
                <Button asChild variant="highlight">
                    <Link href="/">
                        Retour à l’accueil
                        <Icon icon={ArrowRight02Icon} />
                    </Link>
                </Button>
                {actions}
            </div>
        </main>
    );
}
