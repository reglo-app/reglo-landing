import { Location01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import * as motion from "motion/react-client";

import { NewsletterForm } from "@/components/footer/newsletter-form";
import { SocialLogo } from "@/components/footer/social-logos";
import { Logo } from "@/components/layout/logo";
import { reveal } from "@/components/motion/reveal";
import { Uncovered } from "@/components/motion/uncovered";
import { Icon } from "@/components/ui/icon";
import {
    CONTACT_EMAIL,
    FOOTER_LINKS,
    LEGAL_LINKS,
    LOCATION,
    MAPS_URL,
    SECTION_IDS,
    SOCIAL_URLS,
} from "@/lib/links";

const SOCIALS = [
    { label: "LinkedIn", network: "linkedin" },
    { label: "Instagram", network: "instagram" },
] as const;

const COLUMN_TITLE =
    "text-[0.9375rem] font-semibold tracking-[0.04em] whitespace-nowrap text-green-200 uppercase";
/** The line appears when the icon of the link is hovered too. */
const GROUP_UNDERLINE =
    "link-underline whitespace-nowrap group-hover/link:bg-[length:100%_2px] group-focus-visible/link:bg-[length:100%_2px]";
const COLUMN_LINK = "text-[1.0625rem] font-medium xl:text-[1.1875rem]";

export function SiteFooter() {
    return (
        <footer
            id={SECTION_IDS.contact}
            data-dark-panel
            className="on-dark bg-green-dusk overflow-clip px-5 pt-12 pb-6 text-white md:px-10 md:pt-16 xl:px-20 xl:pt-20 xl:pb-7"
        >
            <Uncovered>
                <div className="flex flex-col gap-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                    <div className="w-full max-w-[30rem] min-w-0">
                        <motion.div {...reveal("pop")} className="w-fit">
                            <LogoTile />
                        </motion.div>
                        <NewsletterForm className="mt-6" />
                    </div>
                    <nav
                        aria-label="Pied de page"
                        className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(3,auto)] sm:justify-between lg:-mb-1.5 lg:gap-x-12 2xl:gap-x-20"
                    >
                        {FOOTER_LINKS.map(({ title, links }) => (
                            <div key={title}>
                                <h2 className={COLUMN_TITLE}>{title}</h2>
                                <ul className="mt-2">
                                    {links.map(({ label, href }) => (
                                        <li key={label} className="py-1.5">
                                            <a
                                                href={href}
                                                className={`link-underline whitespace-nowrap ${COLUMN_LINK}`}
                                            >
                                                {label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <ContactColumn />
                    </nav>
                </div>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-[0.9375rem] xl:mt-14 xl:text-base">
                    <p>
                        © {new Date().getFullYear()} Réglo - Tous droits
                        réservés
                    </p>
                    <ul className="flex flex-wrap gap-x-7 gap-y-2">
                        {LEGAL_LINKS.map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="link-underline">
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </Uncovered>
        </footer>
    );
}

function ContactColumn() {
    return (
        <div className="max-sm:col-span-2">
            <h2 className={COLUMN_TITLE}>Contact</h2>
            <address className="mt-2 not-italic">
                <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className={`group/link flex w-fit items-center gap-2.5 py-1.5 ${COLUMN_LINK}`}
                >
                    <Icon icon={Mail01Icon} className="size-5.5 shrink-0" />
                    <span className={GROUP_UNDERLINE}>{CONTACT_EMAIL}</span>
                </a>
                <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={`group/link flex w-fit items-center gap-2.5 py-1.5 ${COLUMN_LINK}`}
                >
                    <Icon icon={Location01Icon} className="size-5.5 shrink-0" />
                    <span className={GROUP_UNDERLINE}>{LOCATION}</span>
                    <span className="sr-only">
                        (Google Maps, nouvel onglet)
                    </span>
                </a>
            </address>
            <ul className="mt-4 flex gap-2">
                {SOCIALS.map(({ label, network }) => (
                    <li key={label}>
                        <a
                            href={SOCIAL_URLS[network]}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${label} (nouvel onglet)`}
                            className="flex size-11 items-center justify-center rounded-xl bg-brand-teal/35 transition-colors duration-300 hover:bg-brand-teal/60"
                        >
                            <SocialLogo network={network} className="size-5" />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** App icon in relief: back to the top of the page. It tilts on hover. */
function LogoTile() {
    return (
        <a
            href="#"
            aria-label="Retour en haut de la page"
            className="bg-logo-tile flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 ease-(--ease-bounce) hover:-translate-y-1.5 hover:rotate-12 motion-reduce:transition-none xl:size-16 xl:rounded-[1.125rem]"
        >
            <Logo className="w-[58%] drop-shadow-md xl:w-[58%]" />
        </a>
    );
}
