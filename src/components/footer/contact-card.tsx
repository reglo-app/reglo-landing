import {
    ArrowRight02Icon,
    InstagramIcon,
    Linkedin02Icon,
} from "@hugeicons/core-free-icons";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
    BOOKING_URL,
    CONTACT_EMAIL,
    SECTION_IDS,
    SOCIAL_URLS,
} from "@/lib/links";

const SOCIALS = [
    { label: "LinkedIn", href: SOCIAL_URLS.linkedin, icon: Linkedin02Icon },
    { label: "Instagram", href: SOCIAL_URLS.instagram, icon: InstagramIcon },
];

/** Every "Demander une démo" button of the page leads here. */
export function ContactCard() {
    return (
        <section
            id={SECTION_IDS.contact}
            aria-labelledby="contact-title"
            className="on-dark bg-green-dusk flex min-h-[21rem] flex-col justify-between gap-12 rounded-3xl p-5 text-white min-[22.5rem]:p-6 xl:rounded-4xl xl:p-8"
        >
            <p className="flex items-center gap-3 font-display text-[2rem] leading-none font-black">
                <Logo className="w-11 xl:w-12" />
                REGLO
            </p>
            <div>
                <h2
                    id="contact-title"
                    className="text-[min(7vw,1.625rem)] leading-[1.2] font-medium sm:text-3xl sm:leading-[1.2] lg:text-[1.625rem] xl:text-[2.25rem]"
                >
                    Parlons de votre QHSE
                    <span className="block text-green-200">
                        en 30&nbsp;minutes de démo
                    </span>
                </h2>
                <Button
                    asChild
                    variant="highlight"
                    className="mt-5 max-sm:w-full lg:w-full"
                >
                    <a href={BOOKING_URL}>
                        Réserver ma démo
                        <Icon icon={ArrowRight02Icon} />
                    </a>
                </Button>
                <div className="mt-5 flex items-center justify-between gap-x-3 gap-y-4">
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="link-underline font-medium xl:text-lg"
                    >
                        {CONTACT_EMAIL}
                    </a>
                    <ul className="flex gap-2">
                        {SOCIALS.map(({ label, href, icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${label} (nouvel onglet)`}
                                    className="flex size-11 items-center justify-center rounded-xl bg-brand-teal transition-colors duration-300 hover:bg-white hover:text-brand-teal"
                                >
                                    <Icon icon={icon} className="size-5.5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
