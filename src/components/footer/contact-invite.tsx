import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { BOOKING_URL, SECTION_IDS } from "@/lib/links";

/** Every "Demander une démo" button of the page leads here. */
export function ContactInvite({ className }: { className?: string }) {
    return (
        <section
            id={SECTION_IDS.contact}
            aria-label="Contact"
            className={className}
        >
            <p className="max-w-[24rem] text-lg leading-normal text-balance xl:text-xl xl:leading-normal">
                Réglo aide les PME à piloter leur QHSE&nbsp;: diagnostic, plan
                d’actions, justificatifs et veille réglementaire, au même
                endroit.
            </p>
            <Button
                asChild
                variant="highlight"
                className="mt-7 max-sm:w-full xl:mt-8"
            >
                <a href={BOOKING_URL}>
                    Réserver ma démo
                    <Icon icon={ArrowRight02Icon} />
                </a>
            </Button>
        </section>
    );
}
