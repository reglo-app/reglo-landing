import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NewsletterForm } from "@/components/footer/newsletter-form";
import { newsletterUrl } from "@/lib/links";

describe("NewsletterForm", () => {
    it("asks for an e-mail address", () => {
        render(<NewsletterForm />);

        const field = screen.getByLabelText(/L’actualité QHSE/);
        expect(field).toBeRequired();
        expect(field).toHaveAttribute("type", "email");
        expect(field).toBeInvalid();
    });

    it("keeps special characters of the address in the message", () => {
        const url = new URL(newsletterUrl("lea+qhse&test@exemple.fr"));

        expect(url.pathname).toBe("contact@reglo.site");
        expect(url.searchParams.get("body")).toContain(
            "lea+qhse&test@exemple.fr",
        );
    });
});
