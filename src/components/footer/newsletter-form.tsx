"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { newsletterUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

/**
 * There is no newsletter service yet: the form opens an e-mail that is already
 * written, and says so. Replace `newsletterUrl` once there is one.
 */
export function NewsletterForm({ className }: { className?: string }) {
    const [sent, setSent] = useState(false);

    function subscribe(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const email = new FormData(event.currentTarget).get("email");
        window.location.assign(newsletterUrl(String(email)));
        setSent(true);
    }

    return (
        <form onSubmit={subscribe} className={cn("relative", className)}>
            <label
                htmlFor="newsletter-email"
                className="block text-[1.375rem] leading-[1.25] font-medium sm:text-2xl sm:leading-[1.25] lg:text-[1.375rem] xl:text-2xl xl:leading-[1.25] 2xl:text-[1.8125rem] 2xl:leading-[1.25]"
            >
                <span className="block text-green-200">L’actualité QHSE,</span>{" "}
                <span className="block text-balance">
                    directement dans votre boîte mail
                </span>
            </label>
            {/* Same focus as the inputs of the application: border and
                halo, lighter here because the background is dark. */}
            <div className="mt-4 flex items-center rounded-[1.125rem] border border-transparent bg-white p-1.5 text-brand-teal transition-[border-color,box-shadow] duration-200 has-[input:focus-visible]:border-green-600 has-[input:focus-visible]:ring-4 has-[input:focus-visible]:ring-green-200/40">
                <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Votre e-mail"
                    className="h-11 min-w-0 flex-1 bg-transparent px-3.5 text-[1.0625rem] outline-none placeholder:text-green-600"
                />
                <Button
                    type="submit"
                    className="px-4 text-base focus-visible:outline-focus-ring!"
                >
                    S’inscrire
                </Button>
            </div>
            <p
                role="status"
                className="text-[0.9375rem] not-empty:mt-2 md:absolute md:top-full"
            >
                {sent &&
                    "Votre messagerie s’ouvre : envoyez l’e-mail pour confirmer."}
            </p>
        </form>
    );
}
