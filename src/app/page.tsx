import { Hero } from "@/components/hero/hero";
import { SiteHeader } from "@/components/layout/site-header";
import { SimulatorSection } from "@/components/simulator/simulator-section";

export default function Home() {
    return (
        <>
            <SiteHeader />
            <main>
                <Hero />
                <SimulatorSection />
            </main>
        </>
    );
}
