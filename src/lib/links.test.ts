import { describe, expect, it } from "vitest";

import { DEMO_URL } from "@/lib/links";

describe("DEMO_URL", () => {
    it("opens an e-mail that is already filled in", () => {
        const url = new URL(DEMO_URL);

        expect(url.protocol).toBe("mailto:");
        expect(url.pathname).toBe("contact@reglo.site");
        expect(url.searchParams.get("subject")).toBe("Demande de démo Réglo");
        expect(url.searchParams.get("body")).toContain("Nombre de salariés");
    });
});
