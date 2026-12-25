import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { FeatureTabs } from "@/components/features/feature-tabs";

const tab = (name: string) => screen.getByRole("tab", { name });

/** Without AnimationEvent in jsdom, React listens to the prefixed event. */
const timeUp = () =>
    fireEvent(
        screen.getByTestId("progress"),
        new Event("webkitAnimationEnd", { bubbles: true }),
    );

describe("FeatureTabs", () => {
    it("moves on when the time of a tab is up, and starts over", () => {
        render(<FeatureTabs>Titre</FeatureTabs>);
        expect(tab("Mesurez")).toHaveAttribute("aria-selected", "true");

        for (const next of ["Réduisez", "Rendez compte", "Mesurez"]) {
            timeUp();
            expect(tab(next)).toHaveAttribute("aria-selected", "true");
        }
    });

    it("opens the picked tab and goes on from there", async () => {
        const user = userEvent.setup();
        render(<FeatureTabs>Titre</FeatureTabs>);

        await user.click(tab("Réduisez"));
        expect(tab("Réduisez")).toHaveAttribute("aria-selected", "true");
        expect(tab("Mesurez")).toHaveAttribute("aria-selected", "false");

        timeUp();
        expect(tab("Rendez compte")).toHaveAttribute("aria-selected", "true");
    });

    it("follows the arrow keys", async () => {
        const user = userEvent.setup();
        render(<FeatureTabs>Titre</FeatureTabs>);

        await user.tab();
        expect(tab("Mesurez")).toHaveFocus();
        await user.keyboard("{ArrowDown}");
        expect(tab("Réduisez")).toHaveFocus();
        await user.keyboard("{ArrowLeft}{ArrowLeft}");
        expect(tab("Rendez compte")).toHaveFocus();
        expect(tab("Rendez compte")).toHaveAttribute("aria-selected", "true");
    });
});
