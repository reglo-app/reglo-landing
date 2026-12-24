import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        template: "%s · Réglo",
        default: "Réglo · La plateforme qui simplifie votre QHSE",
    },
    description:
        "Réglo réunit diagnostic, plan d’actions, preuves et formations sur une seule plateforme pour vos objectifs Qualité, Hygiène-Santé, Sécurité et Environnement.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="fr" className={`${outfit.variable} antialiased`}>
            <body>{children}</body>
        </html>
    );
}
