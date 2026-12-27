"use client";

import { motion } from "motion/react";

import { arrive } from "@/components/intro/intro";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { useOnDarkPanel } from "@/hooks/use-on-dark-panel";
import { useScrolled } from "@/hooks/use-scrolled";
import { DEMO_URL, HOME_URL, LOGIN_URL, NAV_LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

/** Middle of the bar, in pixels from the top of the window. */
const BAR_MIDDLE = 48;

type SiteHeaderProps = {
    /** False when the page does not start with a green panel. */
    startsOnDark?: boolean;
    /** On the home page, the bar drops in behind the curtain. */
    entrance?: boolean;
};

/**
 * Top bar, always visible. Once the page is scrolled, only the empty space in
 * its middle closes: height and spacing stay the same. It is green glass with
 * white text on the green panels, white with dark text on the white sections.
 */
export function SiteHeader({
    startsOnDark = true,
    entrance = false,
}: SiteHeaderProps) {
    const scrolled = useScrolled();
    const light = !useOnDarkPanel(BAR_MIDDLE, startsOnDark);

    return (
        <header
            data-scrolled={scrolled || undefined}
            data-light={light || undefined}
            className={cn(
                "group/header pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center md:top-5",
                !light && "on-dark",
            )}
        >
            <motion.div
                {...(entrance && arrive("drop", 0.45))}
                className="flex w-full justify-center"
            >
                {/* The scrolled widths are the width of the content plus a small
                gap: adjust them when a link is added or renamed. */}
                <div
                    className={cn(
                        "glass-bar pointer-events-auto flex w-[calc(100%-1.5rem)] items-center justify-between rounded-2xl py-2 pr-2 pl-3.5 transition-[width,background-color,color,box-shadow] duration-600 ease-(--ease-shrink) motion-reduce:transition-none md:w-[calc(100%-2.5rem)] xl:w-[max(87%,71.25rem)] xl:max-w-[91.1875rem] xl:rounded-[1.25rem] xl:py-[0.8125rem] xl:pr-4 xl:pl-9",
                        "min-[500px]:group-data-scrolled/header:w-[22rem] xl:group-data-scrolled/header:w-[69.5rem] 2xl:group-data-scrolled/header:w-[72rem]",
                        light
                            ? "glass-bar-light text-brand-teal"
                            : "text-white group-data-scrolled/header:bg-glass-solid",
                    )}
                >
                    <div className="flex items-center gap-12">
                        <a href={HOME_URL} aria-label="Réglo, accueil">
                            <Logo />
                        </a>
                        <nav
                            aria-label="Navigation principale"
                            className="max-xl:hidden"
                        >
                            <ul className="-ml-3.5 flex text-lg 2xl:-ml-4 2xl:gap-1">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            className="link-pill flex h-11 items-center rounded-(--radius-button) px-3.5 2xl:px-4"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className="flex items-center gap-1 xl:gap-3">
                        <Button
                            asChild
                            variant="glass"
                            className="group-data-light/header:border-line-strong group-data-light/header:text-brand-teal group-data-light/header:hover:bg-green-50 max-xl:hidden"
                        >
                            <a href={LOGIN_URL}>Se connecter</a>
                        </Button>
                        {/* Under 500px the bar is too narrow: the same action is
                    right below, in the hero. */}
                        <Button
                            asChild
                            variant="highlight"
                            className="max-[500px]:hidden"
                        >
                            <a href={DEMO_URL}>Demander une démo</a>
                        </Button>
                        <MobileMenu />
                    </div>
                </div>
            </motion.div>
        </header>
    );
}
