import { getImageProps } from "next/image";
import dashboardDesktop from "@/assets/hero/dashboard-desktop.png";
import dashboardMobile from "@/assets/hero/dashboard-mobile.png";

const ALT =
    "Tableau de bord de Réglo : score QHSE global, score par domaine et suivi des actions.";

/**
 * Screenshot of the application: a phone on small screens, the desktop
 * dashboard from `md`. One <picture>, so only one file is downloaded.
 */
export function ProductPreview() {
    const shared = { alt: ALT, quality: 90 } as const;
    const {
        props: { srcSet: desktopSrcSet },
    } = getImageProps({
        ...shared,
        src: dashboardDesktop,
        sizes: "(min-width: 1360px) 1180px, 86vw",
    });
    const {
        props: { srcSet: mobileSrcSet, ...image },
    } = getImageProps({
        ...shared,
        src: dashboardMobile,
        sizes: "276px",
        loading: "eager",
        fetchPriority: "high",
    });

    return (
        <div className="h-[25.5rem] w-[18.25rem] overflow-hidden rounded-t-[2.875rem] bg-white p-2 pb-0 md:aspect-[2/1] md:h-auto md:w-[min(86%,75rem)] md:rounded-t-[1.875rem] md:bg-white/30 md:p-2.5 md:pb-0">
            <div className="h-full overflow-hidden rounded-t-[2.375rem] md:rounded-t-[1.25rem]">
                <picture>
                    <source
                        media="(min-width: 48rem)"
                        srcSet={desktopSrcSet}
                        sizes="(min-width: 1360px) 1180px, 86vw"
                        width={dashboardDesktop.width}
                        height={dashboardDesktop.height}
                    />
                    <source srcSet={mobileSrcSet} sizes="276px" />
                    <img
                        {...image}
                        alt={ALT}
                        decoding="sync"
                        className="h-auto w-full"
                    />
                </picture>
            </div>
        </div>
    );
}
