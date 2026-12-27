import type { Metadata } from "next";
import { Outfit } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { template: `%s - ${SITE_NAME}`, default: SITE_TITLE },
    description: SITE_DESCRIPTION,
};

/** Without script, what waits for its animation would stay hidden. */
const NO_SCRIPT_CSS =
    "[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}[data-curtain]{display:none}";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        // The opening script sets an attribute here before React starts.
        <html
            lang="fr"
            className={`${outfit.variable} antialiased`}
            suppressHydrationWarning
        >
            <body>
                <noscript>
                    <style>{NO_SCRIPT_CSS}</style>
                </noscript>
                {children}
            </body>
        </html>
    );
}
