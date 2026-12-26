import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ARTICLE, GUIDE, INTERVIEW } from "@/components/news/news";
import { NewsSection } from "@/components/news/news-section";

describe("NewsSection", () => {
    it("is the target of the header link", () => {
        render(<NewsSection />);

        expect(
            screen.getByRole("region", { name: "Toutes nos actualités" }),
        ).toHaveAttribute("id", "ressources");
    });

    it.each([INTERVIEW, GUIDE, ARTICLE])(
        "shows the title and the link of: $type",
        ({ title, action }) => {
            render(<NewsSection />);

            expect(
                screen.getByRole("heading", { level: 3, name: title }),
            ).toBeInTheDocument();
            expect(
                screen.getByRole("link", { name: action.label }),
            ).toHaveAttribute("href", action.href);
        },
    );
});
