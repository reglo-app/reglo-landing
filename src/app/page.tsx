import { Hero } from "@/components/hero/hero";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
    return (
        <>
            <SiteHeader />
            <main>
                <Hero />
            </main>
        </>
    );
}
