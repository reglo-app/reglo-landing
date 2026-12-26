import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/footer/site-footer";
import { SECTION_IDS } from "@/lib/links";

describe("SiteFooter", () => {
    it("links to the legal pages of the application", () => {
        render(<SiteFooter />);

        for (const [name, path] of [
            ["Mentions légales", "/mentions-legales"],
            ["Confidentialité", "/confidentialite"],
            ["Charte d’utilisation", "/charte-utilisation"],
        ]) {
            const link = screen.getByRole("link", { name });
            expect(new URL(link.getAttribute("href") ?? "").pathname).toBe(
                path,
            );
        }
    });

    it("only links to sections that exist on the page", () => {
        render(<SiteFooter />);

        const nav = screen.getByRole("navigation", { name: "Pied de page" });
        const anchors = within(nav)
            .getAllByRole("link")
            .map((link) => link.getAttribute("href") ?? "")
            .filter((href) => href.startsWith("#"));
        expect(anchors.length).toBeGreaterThan(0);
        for (const anchor of anchors) {
            expect(Object.values(SECTION_IDS)).toContain(anchor.slice(1));
        }
    });
});
