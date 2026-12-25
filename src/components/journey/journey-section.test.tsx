import {
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { JourneySection } from "@/components/journey/journey-section";

describe("JourneySection", () => {
    afterEach(() => vi.restoreAllMocks());

    it("lists the four steps in order, each with its text and tags", () => {
        render(<JourneySection />);

        const section = screen.getByRole("region", {
            name: /Le parcours\s*Réglo/,
        });
        expect(
            within(section)
                .getAllByRole("heading", { level: 3 })
                .map((title) => title.textContent),
        ).toEqual(["Diagnostic", "Formation", "Mise en œuvre", "Suivi"]);

        const training = within(section)
            .getByRole("heading", { name: "Formation" })
            .closest("li")!;
        expect(within(training).getByText("En ligne")).toBeInTheDocument();
        expect(within(training).getByText(/Formez vos équipes/)).toBeVisible();
    });

    it("shows a step once the line has reached it, and keeps it shown", async () => {
        const place = vi
            .spyOn(Element.prototype, "getBoundingClientRect")
            .mockReturnValue(new DOMRect(0, window.innerHeight + 100));
        render(<JourneySection />);

        const step = screen
            .getByRole("heading", { name: "Suivi" })
            .closest("[data-step]");
        expect(step).toHaveAttribute("data-step", "ahead");

        place.mockReturnValue(new DOMRect(0, 100));
        fireEvent.scroll(window);
        await waitFor(() =>
            expect(step).toHaveAttribute("data-step", "reached"),
        );

        place.mockReturnValue(new DOMRect(0, window.innerHeight + 100));
        fireEvent.scroll(window);
        await new Promise((done) => requestAnimationFrame(done));
        expect(step).toHaveAttribute("data-step", "reached");
    });
});
