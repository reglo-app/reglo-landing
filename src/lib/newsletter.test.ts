import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SITE_URL } from "@/lib/site";

const fetchMock = vi.fn();

function answer(status: number, body: object = {}) {
    return new Response(JSON.stringify(body), { status });
}

/** A new copy each time: the module counts the e-mails of the day. */
async function load() {
    vi.resetModules();
    return import("@/lib/newsletter");
}

beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("BREVO_API_KEY", "test-key");
    vi.stubEnv("BREVO_NEWSLETTER_LIST_ID", "3");
    vi.stubEnv("BREVO_NEWSLETTER_TEMPLATE_ID", "7");
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockReset().mockImplementation(async () => answer(201));
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
});

describe("isEmail", () => {
    it("accepts usual addresses and refuses the others", async () => {
        const { isEmail } = await load();

        for (const email of ["lea@exemple.fr", "lea+qhse@mail.exemple.fr"])
            expect(isEmail(email)).toBe(true);
        for (const email of [
            "",
            "lea",
            "lea@exemple",
            "lea@.fr",
            "a b@exemple.fr",
            `${"a".repeat(250)}@exemple.fr`,
        ])
            expect(isEmail(email)).toBe(false);
    });
});

describe("requestSubscription", () => {
    it("asks Brevo for a confirmation e-mail", async () => {
        const { requestSubscription } = await load();

        expect(await requestSubscription("lea@exemple.fr")).toBe(true);
        const [url, options] = fetchMock.mock.calls[0];
        expect(url).toContain("/contacts/doubleOptinConfirmation");
        expect(options.headers["api-key"]).toBe("test-key");
        expect(JSON.parse(options.body)).toEqual({
            email: "lea@exemple.fr",
            includeListIds: [3],
            templateId: 7,
            redirectionUrl: `${SITE_URL}/newsletter/confirmation`,
        });
    });

    it("does not reveal that the address was already given", async () => {
        const { requestSubscription } = await load();
        fetchMock.mockResolvedValue(answer(400, { code: "duplicate_request" }));

        expect(await requestSubscription("lea@exemple.fr")).toBe(true);
    });

    it("fails without logging the address", async () => {
        const { requestSubscription } = await load();
        fetchMock
            .mockResolvedValueOnce(
                answer(401, {
                    code: "unauthorized",
                    message: "lea@exemple.fr",
                }),
            )
            .mockRejectedValueOnce(new Error("lea@exemple.fr"));

        expect(await requestSubscription("lea@exemple.fr")).toBe(false);
        expect(await requestSubscription("lea@exemple.fr")).toBe(false);
        const logs = vi.mocked(console.error).mock.calls.flat().join(" ");
        expect(logs).toContain("unauthorized");
        expect(logs).not.toContain("lea@exemple.fr");
    });

    it("does not call Brevo without its settings", async () => {
        const { requestSubscription } = await load();
        vi.stubEnv("BREVO_API_KEY", "");

        expect(await requestSubscription("lea@exemple.fr")).toBe(false);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("stops at the daily limit", async () => {
        const { DAILY_LIMIT, requestSubscription } = await load();

        for (let i = 0; i < DAILY_LIMIT; i++)
            await requestSubscription(`lea${i}@exemple.fr`);
        expect(await requestSubscription("lea@exemple.fr")).toBe(false);
        expect(fetchMock).toHaveBeenCalledTimes(DAILY_LIMIT);
    });
});
