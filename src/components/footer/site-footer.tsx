import { Mail01Icon } from "@hugeicons/core-free-icons";

import { ContactInvite } from "@/components/footer/contact-invite";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { SocialLogo } from "@/components/footer/social-logos";
import { Logo } from "@/components/layout/logo";
import { Icon } from "@/components/ui/icon";
import {
    CONTACT_EMAIL,
    FOOTER_LINKS,
    LEGAL_LINKS,
    SOCIAL_URLS,
} from "@/lib/links";
import { cn } from "@/lib/utils";

const SOCIALS = [
    { label: "LinkedIn", network: "linkedin" },
    { label: "Instagram", network: "instagram" },
] as const;

const ICON_LINK =
    "flex size-11 items-center justify-center rounded-xl bg-brand-teal/35 transition-colors duration-300 hover:bg-brand-teal/60";

export function SiteFooter() {
    return (
        <footer
            data-dark-panel
            className="on-dark bg-green-dusk px-5 pt-12 pb-6 text-white md:px-10 md:pt-16 xl:px-20 xl:pt-20 xl:pb-7"
        >
            {/* The columns share the bottom edge of the demo button. */}
            <div className="grid grid-cols-1 gap-14 md:items-end md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
                <div className="flex flex-col items-start gap-7 md:max-lg:col-span-2 xl:gap-8">
                    <LogoTile />
                    <ContactInvite className="max-sm:w-full" />
                </div>
                <nav
                    aria-label="Pied de page"
                    className="grid grid-cols-2 gap-x-6 md:-mb-1.5 md:grid-cols-[auto_auto] md:gap-x-12 2xl:gap-x-20"
                >
                    {FOOTER_LINKS.map(({ title, links }) => (
                        <div key={title}>
                            <h2 className="text-[0.9375rem] font-semibold tracking-[0.04em] whitespace-nowrap text-green-200 uppercase">
                                {title}
                            </h2>
                            <ul className="mt-2">
                                {links.map(({ label, href }) => (
                                    <li key={label} className="py-1.5">
                                        <a
                                            href={href}
                                            className="link-underline text-[1.0625rem] font-medium whitespace-nowrap xl:text-[1.1875rem]"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
                <NewsletterForm className="w-full max-w-[30rem] md:justify-self-end" />
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-[0.9375rem] xl:mt-14 xl:text-base">
                <p>© {new Date().getFullYear()} Réglo - Tous droits réservés</p>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                    <ul className="flex flex-wrap gap-x-7 gap-y-2">
                        {LEGAL_LINKS.map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="link-underline">
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <ul className="flex gap-2">
                        <li>
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className={cn(
                                    ICON_LINK,
                                    "w-auto gap-2.5 px-3.5 font-medium max-[22.5rem]:gap-1.5 max-[22.5rem]:px-2.5",
                                )}
                            >
                                <Icon
                                    icon={Mail01Icon}
                                    className="size-5.5 shrink-0"
                                />
                                {CONTACT_EMAIL}
                            </a>
                        </li>
                        {SOCIALS.map(({ label, network }) => (
                            <li key={label}>
                                <a
                                    href={SOCIAL_URLS[network]}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${label} (nouvel onglet)`}
                                    className={ICON_LINK}
                                >
                                    <SocialLogo
                                        network={network}
                                        className="size-5"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}

/** App icon in relief: back to the top of the page. It tilts on hover. */
function LogoTile() {
    return (
        <a
            href="#"
            aria-label="Retour en haut de la page"
            className="bg-logo-tile flex size-18 shrink-0 items-center justify-center rounded-[1.25rem] transition-transform duration-500 ease-(--ease-bounce) hover:-translate-y-1.5 hover:rotate-12 motion-reduce:transition-none xl:size-24 xl:rounded-[1.625rem]"
        >
            <Logo className="w-[58%] drop-shadow-md xl:w-[58%]" />
        </a>
    );
}
