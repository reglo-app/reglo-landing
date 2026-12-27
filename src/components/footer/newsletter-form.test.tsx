import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { NewsletterForm } from "@/components/footer/newsletter-form";
import { requestSubscription } from "@/lib/newsletter";

vi.mock("@/lib/newsletter", async (original) => ({
    ...(await original<typeof import("@/lib/newsletter")>()),
    requestSubscription: vi.fn(),
}));
const request = vi.mocked(requestSubscription);

async function subscribe(email: string) {
    const user = userEvent.setup();
    render(<NewsletterForm />);
    await user.type(screen.getByLabelText(/L’actualité QHSE/), email);
    await user.click(screen.getByRole("button", { name: "S’inscrire" }));
}

describe("NewsletterForm", () => {
    beforeEach(() => {
        request.mockReset().mockResolvedValue(true);
    });

    it("asks for an e-mail address", () => {
        render(<NewsletterForm />);

        const field = screen.getByLabelText(/L’actualité QHSE/);
        expect(field).toBeRequired();
        expect(field).toHaveAttribute("type", "email");
        expect(field).toBeInvalid();
    });

    it("asks to confirm with the e-mail that was sent", async () => {
        await subscribe("lea@exemple.fr");

        expect(await screen.findByText(/Cliquez sur le lien/)).toBeVisible();
        expect(request).toHaveBeenCalledWith("lea@exemple.fr");
        expect(screen.getByLabelText(/L’actualité QHSE/)).toHaveValue("");
    });

    it("keeps the address when the subscription fails", async () => {
        request.mockResolvedValue(false);
        await subscribe("lea@exemple.fr");

        expect(await screen.findByText(/a échoué/)).toBeVisible();
        const field = screen.getByLabelText(/L’actualité QHSE/);
        expect(field).toHaveValue("lea@exemple.fr");
        expect(field).toHaveAccessibleDescription(/a échoué/);
    });

    it("refuses an address without a full domain", async () => {
        await subscribe("lea@exemple");

        expect(await screen.findByText(/non valide/)).toBeVisible();
        expect(request).not.toHaveBeenCalled();
    });

    it("ignores the robots that fill in the hidden field", async () => {
        const { container } = render(<NewsletterForm />);
        const trap = container.querySelector<HTMLInputElement>(
            "input[name=website]",
        )!;
        trap.value = "https://spam.example";
        const user = userEvent.setup();
        await user.type(
            screen.getByLabelText(/L’actualité QHSE/),
            "robot@exemple.fr",
        );
        await user.click(screen.getByRole("button", { name: "S’inscrire" }));

        expect(await screen.findByText(/Cliquez sur le lien/)).toBeVisible();
        expect(request).not.toHaveBeenCalled();
    });
});
