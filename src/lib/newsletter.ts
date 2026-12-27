import { SITE_URL } from "@/lib/site";

const BREVO_URL = "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

/** Page opened by the link of the confirmation e-mail. */
export const CONFIRMATION_PATH = "/newsletter/confirmation";

const DAY = 24 * 60 * 60 * 1000;
/**
 * Confirmation e-mails per day. The Brevo account also sends the e-mails of
 * the application: robots must not use up its daily quota.
 */
export const DAILY_LIMIT = 100;

let sentAt: number[] = [];

/** Kept in memory, without any personal data: the site runs in one process. */
function reserveSending(now: number) {
    sentAt = sentAt.filter((time) => now - time < DAY);
    if (sentAt.length >= DAILY_LIMIT) return false;
    sentAt.push(now);
    return true;
}

/** Same idea as the browser: something, an @, and a domain with a dot. */
export function isEmail(value: string) {
    return value.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

/**
 * Asks Brevo to send the confirmation e-mail. The address only joins the list
 * once its owner has clicked on the link. Server only: it reads the API key.
 */
export async function requestSubscription(email: string): Promise<boolean> {
    const apiKey = process.env.BREVO_API_KEY;
    const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
    const templateId = Number(process.env.BREVO_NEWSLETTER_TEMPLATE_ID);
    if (!apiKey || !listId || !templateId) {
        console.error("Newsletter: the BREVO_* variables are not set.");
        return false;
    }
    if (!reserveSending(Date.now())) {
        console.error("Newsletter: daily limit reached.");
        return false;
    }

    try {
        const response = await fetch(BREVO_URL, {
            method: "POST",
            headers: {
                "api-key": apiKey,
                "content-type": "application/json",
                accept: "application/json",
            },
            body: JSON.stringify({
                email,
                includeListIds: [listId],
                templateId,
                redirectionUrl: `${SITE_URL}${CONFIRMATION_PATH}`,
            }),
            signal: AbortSignal.timeout(8000),
        });
        if (response.ok) return true;

        // The message of Brevo may contain the address: only log the code.
        const { code } = await response.json().catch(() => ({ code: null }));
        // Already asked: same answer, so as not to reveal who is subscribed.
        if (code === "duplicate_request") return true;
        console.error(`Newsletter: Brevo answered ${response.status}`, code);
    } catch (error) {
        console.error(
            "Newsletter: Brevo cannot be reached.",
            error instanceof Error ? error.name : "",
        );
    }
    return false;
}
