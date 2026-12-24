"use client";

import { useEffect, useState } from "react";
import {
    ArrowRight01Icon,
    ArrowRight02Icon,
    Cancel01Icon,
    Menu01Icon,
} from "@hugeicons/core-free-icons";
import { Dialog } from "radix-ui";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/layout/logo";
import { DEMO_URL, LOGIN_URL, NAV_LINKS } from "@/lib/links";

/** Same breakpoint as `xl` in the header, where the links are visible. */
const DESKTOP_QUERY = "(min-width: 71.875rem)";

const ICON_BUTTON =
    "flex size-11 items-center justify-center rounded-(--radius-button) text-white";

/** The content rises line by line, once the panel has started to unroll. */
const ITEM = "animate-menu-item motion-reduce:animate-none";
const itemDelay = (index: number) => ({
    animationDelay: `${150 + index * 60}ms`,
});

/** Full screen menu, under the `xl` breakpoint. */
export function MobileMenu() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    // Tablet turned to landscape: the menu must not stay over the page.
    useEffect(() => {
        const desktop = window.matchMedia(DESKTOP_QUERY);
        const onChange = () => {
            if (desktop.matches) setOpen(false);
        };
        desktop.addEventListener("change", onChange);
        return () => desktop.removeEventListener("change", onChange);
    }, []);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
                aria-label="Ouvrir le menu"
                className={`${ICON_BUTTON} xl:hidden`}
            >
                <Icon
                    icon={Menu01Icon}
                    strokeWidth={1.5}
                    className="size-[1.625rem]"
                />
            </Dialog.Trigger>
            <Dialog.Portal>
                {/* Locks the scroll of the page under the menu. */}
                <Dialog.Overlay className="fixed inset-0 z-50" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="on-dark bg-green-panel fixed inset-0 z-50 flex flex-col overflow-y-auto px-3 pt-3 pb-8 text-white data-[state=closed]:animate-menu-out data-[state=open]:animate-menu-in motion-reduce:animate-none md:px-5 md:pt-5"
                >
                    <Dialog.Title className="sr-only">Menu</Dialog.Title>
                    <div className="glass-bar flex shrink-0 items-center justify-between rounded-2xl py-2 pr-2 pl-3.5">
                        <Logo />
                        <Dialog.Close
                            aria-label="Fermer le menu"
                            className={ICON_BUTTON}
                        >
                            <Icon
                                icon={Cancel01Icon}
                                strokeWidth={1.5}
                                className="size-[1.625rem] animate-menu-close motion-reduce:animate-none"
                            />
                        </Dialog.Close>
                    </div>
                    <nav
                        aria-label="Navigation principale"
                        className="mt-8 px-2"
                    >
                        <ul>
                            {NAV_LINKS.map((link, index) => (
                                <li
                                    key={link.href}
                                    className={`border-b border-white ${ITEM}`}
                                    style={itemDelay(index)}
                                >
                                    <a
                                        href={link.href}
                                        onClick={close}
                                        className="flex items-center justify-between py-[1.125rem] text-2xl leading-[1.3] font-semibold"
                                    >
                                        {link.label}
                                        <Icon
                                            icon={ArrowRight01Icon}
                                            strokeWidth={1.5}
                                            className="size-[1.375rem]"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div
                        className={`mt-auto flex flex-col gap-3 px-2 pt-10 ${ITEM}`}
                        style={itemDelay(NAV_LINKS.length)}
                    >
                        <Button asChild variant="highlight">
                            <a href={DEMO_URL} onClick={close}>
                                Demander une démo
                                <Icon icon={ArrowRight02Icon} />
                            </a>
                        </Button>
                        <Button asChild variant="glass">
                            <a href={LOGIN_URL}>Se connecter</a>
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
