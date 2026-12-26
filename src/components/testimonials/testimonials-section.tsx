import { TestimonialFan } from "@/components/testimonials/testimonial-fan";
import { Highlight } from "@/components/ui/highlight";
import { SECTION_IDS } from "@/lib/links";

export function TestimonialsSection() {
    return (
        <section
            id={SECTION_IDS.testimonials}
            aria-labelledby="testimonials-title"
            className="isolate overflow-clip rounded-[2.5rem] bg-brand-blue px-5 py-18 md:py-24 xl:rounded-[4rem] xl:px-12"
        >
            <h2
                id="testimonials-title"
                className="text-center font-display text-[min(8.2vw,3rem)] leading-[1.1] font-black tracking-[-0.01em] uppercase"
            >
                <span className="block">Ils en parlent</span>{" "}
                <Highlight>mieux que nous</Highlight>
            </h2>
            <div className="mt-10 md:mt-14">
                <TestimonialFan />
            </div>
            <p className="mt-7 text-center text-[0.9375rem] text-balance">
                Exemples d’avis, en attendant ceux de nos premiers clients.
            </p>
        </section>
    );
}
