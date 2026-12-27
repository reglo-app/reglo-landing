"use server";

import { isEmail, requestSubscription } from "@/lib/newsletter";

/** The messages stay short: there is room for one line in the footer. */
export type NewsletterState = {
    status: "idle" | "sent" | "error";
    message: string;
    /** Given back after an error, so that it does not have to be typed again. */
    email: string;
};

const SENT: NewsletterState = {
    status: "sent",
    message: "Cliquez sur le lien reçu par e-mail pour confirmer.",
    email: "",
};

export async function subscribeToNewsletter(
    _previous: NewsletterState,
    formData: FormData,
): Promise<NewsletterState> {
    // Hidden field: only robots fill it in. They get the usual answer.
    if (formData.get("website")) return SENT;

    const email = String(formData.get("email") ?? "").trim();
    if (!isEmail(email)) {
        return {
            status: "error",
            message: "Adresse non valide. Exemple : nom@entreprise.fr",
            email,
        };
    }
    if (await requestSubscription(email)) return SENT;
    return {
        status: "error",
        message: "L’inscription a échoué. Réessayez un peu plus tard.",
        email,
    };
}
