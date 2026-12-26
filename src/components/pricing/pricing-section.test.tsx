import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { HEADCOUNTS, planFor } from "@/components/pricing/plans";
import { PricingSection } from "@/components/pricing/pricing-section";

const card = (name: string) => screen.getByRole("button", { name });
const slider = () => screen.getByRole("slider", { name: /Combien êtes-vous/ });

const slideTo = (headcount: number) =>
    fireEvent.change(slider(), {
        target: { value: HEADCOUNTS.indexOf(headcount) },
    });

describe("planFor", () => {
    it.each([
        [20, "Essentiel"],
        [49, "Essentiel"],
        [50, "Pro"],
        [149, "Pro"],
        [150, "Premium"],
        [250, "Premium"],
    ])("gives the plan for %i employees", (headcount, name) => {
        expect(planFor(headcount).name).toBe(name);
    });
});

describe("PricingSection", () => {
    it("points at the plan that matches the headcount", () => {
        render(<PricingSection />);
        expect(card("Pro")).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByText(/^4,98/)).toBeInTheDocument();

        slideTo(20);
        expect(card("Essentiel")).toHaveAttribute("aria-pressed", "true");
        expect(card("Pro")).toHaveAttribute("aria-pressed", "false");
        expect(screen.getByText(/^7,45/)).toBeInTheDocument();
        expect(slider()).toHaveAttribute(
            "aria-valuetext",
            "20 salariés, formule Essentiel",
        );

        slideTo(250);
        expect(card("Premium")).toHaveAttribute("aria-pressed", "true");
    });

    it("lowers the prices for a year paid at once", async () => {
        const user = userEvent.setup();
        render(<PricingSection />);

        await user.click(screen.getByRole("radio", { name: /Annuel/ }));
        for (const price of ["134", "269", "449"]) {
            expect(screen.getByText(price)).toBeInTheDocument();
        }
        expect(screen.getByText(/^4,48/)).toBeInTheDocument();
        expect(
            screen.getByText(/^3\s228\s€ HT facturés une fois par an$/),
        ).toBeInTheDocument();

        await user.click(screen.getByRole("radio", { name: "Mensuel" }));
        expect(screen.getByText("299")).toBeInTheDocument();
    });

    it("moves the slider when a plan is picked", async () => {
        const user = userEvent.setup();
        render(<PricingSection />);

        await user.click(card("Premium"));
        expect(card("Premium")).toHaveAttribute("aria-pressed", "true");
        expect(slider()).toHaveAttribute(
            "aria-valuetext",
            "200 salariés, formule Premium",
        );
    });
});
