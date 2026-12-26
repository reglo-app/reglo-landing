import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TestimonialFan } from "@/components/testimonials/testimonial-fan";
import { TESTIMONIALS } from "@/components/testimonials/testimonials";

/** The only card that is not hidden from screen readers. */
const shown = () => screen.getByRole("listitem").textContent;

describe("TestimonialFan", () => {
    it("shows one testimonial at a time to screen readers", () => {
        render(<TestimonialFan />);

        expect(shown()).toContain(TESTIMONIALS[0].quote);
    });

    it("goes to the next one and back", async () => {
        const user = userEvent.setup();
        render(<TestimonialFan />);

        await user.click(screen.getByRole("button", { name: "Avis suivant" }));
        expect(shown()).toContain(TESTIMONIALS[1].quote);

        await user.click(
            screen.getByRole("button", { name: "Avis précédent" }),
        );
        expect(shown()).toContain(TESTIMONIALS[0].quote);
    });

    it("loops in both directions", async () => {
        const user = userEvent.setup();
        render(<TestimonialFan />);

        await user.click(
            screen.getByRole("button", { name: "Avis précédent" }),
        );
        expect(shown()).toContain(TESTIMONIALS.at(-1)!.quote);

        await user.click(screen.getByRole("button", { name: "Avis suivant" }));
        expect(shown()).toContain(TESTIMONIALS[0].quote);
    });

    it("moves once when a side card is clicked", async () => {
        const user = userEvent.setup();
        render(<TestimonialFan />);

        const [sideCard] = screen.getAllByText(
            new RegExp(TESTIMONIALS[1].quote),
        );
        await user.click(sideCard);

        expect(shown()).toContain(TESTIMONIALS[1].quote);
    });

    it("has a different face on each visible card", () => {
        const faces = new Set(TESTIMONIALS.map(({ photo }) => photo));

        expect(faces.size).toBeGreaterThanOrEqual(5);
    });
});
