import {
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "@/components/layout/site-header";
import { NAV_LINKS } from "@/lib/links";

describe("SiteHeader", () => {
    it("links to every section of the page", () => {
        render(<SiteHeader />);

        const nav = screen.getByRole("navigation", {
            name: "Navigation principale",
        });
        for (const link of NAV_LINKS) {
            expect(
                within(nav).getByRole("link", { name: link.label }),
            ).toHaveAttribute("href", link.href);
        }
    });

    it("shrinks once the page is scrolled", () => {
        render(<SiteHeader />);
        const header = screen.getByRole("banner");
        expect(header).not.toHaveAttribute("data-scrolled");

        window.scrollY = 200;
        fireEvent.scroll(window);
        expect(header).toHaveAttribute("data-scrolled");

        window.scrollY = 0;
        fireEvent.scroll(window);
        expect(header).not.toHaveAttribute("data-scrolled");
    });

    it("turns white once the green hero is passed", () => {
        render(
            <>
                <SiteHeader />
                <div data-dark-panel data-testid="hero" />
            </>,
        );
        const header = screen.getByRole("banner");
        const hero = screen.getByTestId("hero");

        hero.getBoundingClientRect = () => new DOMRect(0, -200, 1000, 900);
        fireEvent.scroll(window);
        expect(header).not.toHaveAttribute("data-light");

        hero.getBoundingClientRect = () => new DOMRect(0, -900, 1000, 900);
        fireEvent.scroll(window);
        expect(header).toHaveAttribute("data-light");
    });

    it("opens the mobile menu and closes it when a link is chosen", async () => {
        const user = userEvent.setup();
        render(<SiteHeader />);

        await user.click(
            screen.getByRole("button", { name: "Ouvrir le menu" }),
        );
        const menu = await screen.findByRole("dialog", { name: "Menu" });
        await user.click(within(menu).getByRole("link", { name: "Tarifs" }));

        await waitFor(() =>
            expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
        );
    });

    it("closes the mobile menu with the keyboard", async () => {
        const user = userEvent.setup();
        render(<SiteHeader />);

        const trigger = screen.getByRole("button", { name: "Ouvrir le menu" });
        await user.click(trigger);
        await screen.findByRole("dialog", { name: "Menu" });
        await user.keyboard("{Escape}");

        await waitFor(() => expect(trigger).toHaveFocus());
    });
});
