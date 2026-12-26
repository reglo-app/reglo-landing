import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactInvite } from "@/components/footer/contact-invite";

describe("ContactInvite", () => {
    it("is the target of the demo buttons of the page", () => {
        render(<ContactInvite />);

        expect(screen.getByRole("region", { name: "Contact" })).toHaveAttribute(
            "id",
            "contact",
        );
    });

    it("opens an e-mail that is already filled in", () => {
        render(<ContactInvite />);

        const link = screen.getByRole("link", { name: "Réserver ma démo" });
        const url = new URL(link.getAttribute("href") ?? "");
        expect(url.protocol).toBe("mailto:");
        expect(url.pathname).toBe("contact@reglo.site");
        expect(url.searchParams.get("subject")).toBe("Demande de démo Réglo");
        expect(url.searchParams.get("body")).toContain("Nombre de salariés");
    });
});
