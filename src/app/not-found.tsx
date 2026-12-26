import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CONTACT_EMAIL } from "@/lib/links";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
    return (
        <main className="on-dark bg-green-dusk flex min-h-dvh flex-col items-center justify-center px-5 py-12 text-center text-white">
            <Link
                href="/"
                aria-label="Réglo, accueil"
                className="bg-logo-tile flex size-20 -rotate-12 items-center justify-center rounded-[1.375rem] xl:size-24 xl:rounded-[1.625rem]"
            >
                <Logo className="w-[58%] drop-shadow-md xl:w-[58%]" />
            </Link>
            <p className="mt-9 text-lg font-semibold text-green-200">
                Erreur 404
            </p>
            <h1 className="mt-3 font-display text-[min(9vw,4rem)] leading-[1.12] font-black tracking-[-0.01em] uppercase">
                <span className="block">Cette page</span>{" "}
                <span className="block">n’est pas réglo</span>
            </h1>
            <p className="mt-6 max-w-[27rem] text-lg leading-normal text-balance xl:text-xl xl:leading-normal">
                Elle n’existe pas ou elle a changé d’adresse. Pas de panique,
                tout le reste est en ordre.
            </p>
            <div className="mt-9 flex gap-3 max-sm:w-full max-sm:max-w-[26.25rem] max-sm:flex-col sm:gap-4">
                <Button asChild variant="highlight">
                    <Link href="/">
                        Retour à l’accueil
                        <Icon icon={ArrowRight02Icon} />
                    </Link>
                </Button>
                <Button asChild variant="glass">
                    <a href={`mailto:${CONTACT_EMAIL}`}>Nous écrire</a>
                </Button>
            </div>
        </main>
    );
}
