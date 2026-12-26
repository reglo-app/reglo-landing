import { ContactCard } from "@/components/footer/contact-card";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { Wordmark } from "@/components/footer/wordmark";
import { Logo } from "@/components/layout/logo";
import { FOOTER_LINKS } from "@/lib/links";

export function SiteFooter() {
    return (
        <footer className="overflow-x-clip px-3 pt-10 md:px-5 md:pt-12">
            <div className="mx-auto max-w-[112rem]">
                <div className="relative grid grid-cols-1 gap-3 lg:grid-cols-[21rem_1fr] xl:grid-cols-[27rem_1fr] lg:gap-4">
                    <ContactCard />
                    <LogoTile />
                    <div className="flex flex-col justify-between gap-12 rounded-3xl bg-green-50 p-5 min-[22.5rem]:p-6 lg:min-h-[27rem] xl:rounded-4xl xl:p-9">
                        <nav
                            aria-label="Pied de page"
                            className="grid grid-cols-[1.2fr_1fr] gap-x-3 min-[22.5rem]:grid-cols-2 min-[22.5rem]:gap-x-6 gap-y-8 sm:flex sm:gap-x-12 lg:gap-x-8 xl:gap-x-20 2xl:gap-x-28"
                        >
                            {FOOTER_LINKS.map(({ title, links }) => (
                                <div key={title}>
                                    <h2 className="whitespace-nowrap text-green-600 xl:text-[1.0625rem]">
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
                        <div className="flex gap-x-8 gap-y-10 max-sm:flex-col-reverse sm:items-end sm:justify-between">
                            <div className="text-[0.9375rem] leading-normal xl:text-base text-green-600">
                                <p>© {new Date().getFullYear()} Réglo</p>
                                <p>Solution 100&nbsp;% française</p>
                            </div>
                            <NewsletterForm className="w-full sm:max-w-[24rem] xl:max-w-[30rem]" />
                        </div>
                    </div>
                </div>
                {/* The cards cover the top of the letters. */}
                <Wordmark className="relative -z-10 -mt-2" />
            </div>
        </footer>
    );
}

/** App icon laid over the top right corner of the cards: back to the top of the page. */
function LogoTile() {
    return (
        <a
            href="#"
            aria-label="Retour en haut de la page"
            className="bg-logo-tile absolute -top-9 right-6 flex size-24 max-[22.5rem]:-top-8 max-[22.5rem]:right-3 max-[22.5rem]:size-18 max-[22.5rem]:rounded-[1.25rem] rotate-12 items-center justify-center rounded-[1.625rem] text-white transition-transform duration-500 ease-(--ease-bounce) hover:-translate-y-2 hover:-rotate-6 motion-reduce:transition-none sm:right-8 sm:size-28 sm:rounded-[1.875rem] lg:right-4 xl:-top-11 xl:right-6 xl:size-34 xl:rounded-[2.25rem]"
        >
            <Logo className="w-[58%] drop-shadow-md xl:w-[58%]" />
        </a>
    );
}
