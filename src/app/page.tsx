import { Hero } from "@/components/hero/hero";
import { BenefitsSection } from "@/components/benefits/benefits-section";
import { FeaturesSection } from "@/components/features/features-section";
import { JourneySection } from "@/components/journey/journey-section";
import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { NewsSection } from "@/components/news/news-section";
import { PricingSection } from "@/components/pricing/pricing-section";
import { SimulatorSection } from "@/components/simulator/simulator-section";
import { SupportSection } from "@/components/support/support-section";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";

export default function Home() {
    return (
        <>
            <SiteHeader />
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
        </>
    );
}
