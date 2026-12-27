import type { Metadata } from "next";

import { Hero } from "@/components/hero/hero";
import { BenefitsSection } from "@/components/benefits/benefits-section";
import { FeaturesSection } from "@/components/features/features-section";
import { JourneySection } from "@/components/journey/journey-section";
import { PageIntro } from "@/components/intro/page-intro";
import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { NewsSection } from "@/components/news/news-section";
import { PricingSection } from "@/components/pricing/pricing-section";
import { SimulatorSection } from "@/components/simulator/simulator-section";
import { SupportSection } from "@/components/support/support-section";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import {
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_TITLE,
    STRUCTURED_DATA,
} from "@/lib/site";

/** The share picture is opengraph-image.jpg, next to this file. */
export const metadata: Metadata = {
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: "fr_FR",
        siteName: SITE_NAME,
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: "/",
    },
    twitter: { card: "summary_large_image" },
};

export default function Home() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(STRUCTURED_DATA).replace(
                        /</g,
                        "\\u003c",
                    ),
                }}
            />
            <PageIntro>
                <SiteHeader entrance />
                <main>
                    <Hero />
                    <SimulatorSection />
                    <BenefitsSection />
                    <FeaturesSection />
                    <JourneySection />
                    <SupportSection />
                    <PricingSection />
                    <TestimonialsSection />
                    <NewsSection />
                </main>
                <SiteFooter />
            </PageIntro>
        </>
    );
}
