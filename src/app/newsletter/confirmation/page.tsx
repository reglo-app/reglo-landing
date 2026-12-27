import type { Metadata } from "next";

import { MessagePage } from "@/components/layout/message-page";

/** Only reached from the confirmation e-mail: not for the search engines. */
export const metadata: Metadata = {
    title: "Inscription confirmée",
    robots: { index: false },
};

export default function NewsletterConfirmation() {
    return (
        <MessagePage title={["C’est bon,", "vous êtes réglo"]}>
            Votre inscription est confirmée. L’actualité QHSE arrivera
            directement dans votre boîte mail.
        </MessagePage>
    );
}
