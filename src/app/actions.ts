"use server";

import { isEmail, requestSubscription } from "@/lib/newsletter";

export type NewsletterState = {
    status: "idle" | "sent" | "error";
    /** Only for an error, and short: there is room for one line. */
    message: string;
    /** Shown once sent, or given back to be corrected after an error. */
    email: string;
};

export async function subscribeToNewsletter(
    _previous: NewsletterState,
    formData: FormData,
): Promise<NewsletterState> {
    const email = String(formData.get("email") ?? "").trim();
    const sent: NewsletterState = { status: "sent", message: "", email };
    // Hidden field: only robots fill it in. They get the usual answer.
    if (formData.get("website")) return sent;

    if (!isEmail(email)) {
        return {
            status: "error",
            message: "Adresse non valide. Exemple : nom@entreprise.fr",
            email,
        };
    }
    if (await requestSubscription(email)) return sent;
    return {
        status: "error",
        message: "L’inscription a échoué. Réessayez un peu plus tard.",
        email,
    };
}
