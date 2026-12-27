import type { Metadata } from "next";

import { MessagePage } from "@/components/layout/message-page";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/links";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
    return (
        <MessagePage
            tilted
            title={["Cette page", "n’est pas réglo"]}
            actions={
                <Button asChild variant="glass">
                    <a href={`mailto:${CONTACT_EMAIL}`}>Nous écrire</a>
                </Button>
            }
        >
            Elle n’existe pas ou elle a changé d’adresse. Pas de panique, tout
            le reste est en ordre.
        </MessagePage>
    );
}
