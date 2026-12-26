import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import NotFound from "@/app/not-found";

describe("NotFound", () => {
    it("says what happened and leads back to the home page", () => {
        render(<NotFound />);

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Cette page n’est pas réglo",
        );
        expect(
            screen.getByRole("link", { name: "Retour à l’accueil" }),
        ).toHaveAttribute("href", "/");
    });
});
