import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BenefitPanels } from "@/components/benefits/benefit-panels";

const opener = (name: RegExp) =>
    screen
        .getAllByRole("button", { name })
        .find((button) => !button.getAttribute("aria-label"))!;

describe("BenefitPanels", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("opens a panel under the mouse when they are side by side", async () => {
        const smallScreen = window.matchMedia;
        vi.spyOn(window, "matchMedia").mockImplementation((query) =>
            Object.assign(smallScreen(query), { matches: true }),
        );
        const user = userEvent.setup();
        render(<BenefitPanels />);
        const documents = opener(/classer mes documents/i);

        await user.hover(documents);

        await waitFor(() =>
            expect(documents).toHaveAttribute("aria-expanded", "true"),
        );
        expect(document.body).toHaveFocus();
    });

    it("does not open a stacked panel under the mouse", async () => {
        const user = userEvent.setup();
        render(<BenefitPanels />);
        const documents = opener(/classer mes documents/i);

        await user.hover(documents);
        await new Promise((resolve) => setTimeout(resolve, 150));

        expect(documents).toHaveAttribute("aria-expanded", "false");
    });

    it("keeps a single panel open", async () => {
        const user = userEvent.setup();
        render(<BenefitPanels />);
        const support = opener(/vrai accompagnement/i);
        const documents = opener(/classer mes documents/i);
        expect(support).toHaveAttribute("aria-expanded", "true");
        expect(documents).toHaveAttribute("aria-expanded", "false");

        await user.click(documents);

        expect(support).toHaveAttribute("aria-expanded", "false");
        expect(documents).toHaveAttribute("aria-expanded", "true");
        await waitFor(() =>
            expect(
                screen.getByRole("heading", { name: /classer mes documents/i }),
            ).toHaveFocus(),
        );
    });

    it("closes a panel and gives the focus back to its button", async () => {
        const user = userEvent.setup();
        render(<BenefitPanels />);

        await user.click(
            screen.getByRole("button", { name: /fermer.*accompagnement/i }),
        );

        const support = opener(/vrai accompagnement/i);
        expect(support).toHaveAttribute("aria-expanded", "false");
        await waitFor(() => expect(support).toHaveFocus());
    });
});
