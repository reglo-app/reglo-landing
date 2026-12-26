import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SupportSection } from "@/components/support/support-section";
import { DEMO_URL } from "@/lib/links";

describe("SupportSection", () => {
    it("presents the support and leads to the contact section", () => {
        render(<SupportSection />);

        const section = screen.getByRole("region", {
            name: /un accompagnement sur mesure/,
        });
        expect(
            within(section).getByRole("link", { name: "Parler à un expert" }),
        ).toHaveAttribute("href", DEMO_URL);
        // The drawing is decorative: nothing to read in it.
        expect(within(section).queryByRole("img")).not.toBeInTheDocument();
    });
});
