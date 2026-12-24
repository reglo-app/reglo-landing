import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "@/components/hero/hero";
import { DEMO_URL, DIAGNOSTIC_URL } from "@/lib/links";

describe("Hero", () => {
    it("shows the title and the two main actions", () => {
        render(<Hero />);

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Simplifiez et boostez vos objectifs QHSE",
        );
        expect(
            screen.getByRole("link", { name: "Faire mon diagnostic gratuit" }),
        ).toHaveAttribute("href", DIAGNOSTIC_URL);
        for (const link of screen.getAllByRole("link", {
            name: "Demander une démo",
        })) {
            expect(link).toHaveAttribute("href", DEMO_URL);
        }
    });

    it("describes the product screenshot", () => {
        render(<Hero />);

        expect(
            screen.getByRole("img", { name: /Tableau de bord de Réglo/ }),
        ).toBeInTheDocument();
    });
});
