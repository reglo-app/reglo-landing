import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactCard } from "@/components/footer/contact-card";

describe("ContactCard", () => {
    it("is the target of the demo buttons of the page", () => {
        render(<ContactCard />);

        expect(
            screen.getByRole("region", { name: /^Parlons de votre QHSE/ }),
        ).toHaveAttribute("id", "contact");
    });

    it("opens an e-mail that is already filled in", () => {
        render(<ContactCard />);

        const link = screen.getByRole("link", { name: "Réserver ma démo" });
        const url = new URL(link.getAttribute("href") ?? "");
        expect(url.protocol).toBe("mailto:");
        expect(url.pathname).toBe("contact@reglo.site");
        expect(url.searchParams.get("subject")).toBe("Demande de démo Réglo");
        expect(url.searchParams.get("body")).toContain("Nombre de salariés");
    });

    it("also shows the address, to copy it", () => {
        render(<ContactCard />);

        expect(
            screen.getByRole("link", { name: "contact@reglo.site" }),
        ).toHaveAttribute("href", "mailto:contact@reglo.site");
    });

    it("names the social networks for screen readers", () => {
        render(<ContactCard />);

        for (const name of ["LinkedIn", "Instagram"]) {
            expect(
                screen.getByRole("link", { name: `${name} (nouvel onglet)` }),
            ).toHaveAttribute("target", "_blank");
        }
    });
});
