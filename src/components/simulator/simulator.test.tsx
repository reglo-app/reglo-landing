import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Simulator } from "@/components/simulator/simulator";

const next = (name: RegExp) =>
    fireEvent.click(screen.getByRole("button", { name }));

describe("Simulator", () => {
    it("goes through the three questions and shows a sourced estimate", () => {
        render(<Simulator />);

        fireEvent.click(screen.getByRole("checkbox", { name: /direction/i }));
        next(/poursuivre/i);
        expect(
            screen.getByRole("heading", { name: /quel est votre secteur/i }),
        ).toHaveFocus();

        fireEvent.click(screen.getByRole("radio", { name: "BTP" }));
        next(/poursuivre/i);
        fireEvent.click(screen.getByRole("radio", { name: "16 à 45 jours" }));
        next(/voir mon estimation/i);

        // 1,677 € of direct cost, plus three times that amount.
        expect(screen.getByText(/^6\s708\s€$/)).toBeInTheDocument();
        expect(screen.getByText(/^1\s677\s€$/)).toBeInTheDocument();
        expect(screen.getByText(/direction/i)).toBeInTheDocument();
        expect(
            screen.getByRole("link", { name: /coûts moyens officiels 2026/i }),
        ).toHaveAttribute("href", expect.stringContaining("legifrance"));
    });

    it("asks for an answer before going on", () => {
        render(<Simulator />);
        next(/poursuivre/i);
        next(/poursuivre/i);

        expect(screen.getByRole("alert")).toHaveTextContent(
            /choisissez une réponse/i,
        );
        expect(screen.getByText(/étape 2 sur 3/i)).toBeInTheDocument();
    });

    it("keeps the answers when going back", () => {
        render(<Simulator />);
        next(/poursuivre/i);
        fireEvent.click(screen.getByRole("radio", { name: "Métallurgie" }));
        next(/retour/i);
        next(/poursuivre/i);

        expect(
            screen.getByRole("radio", { name: "Métallurgie" }),
        ).toBeChecked();
    });
});
