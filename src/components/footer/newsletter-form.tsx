"use client";

import { useActionState } from "react";

import { subscribeToNewsletter, type NewsletterState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INITIAL_STATE: NewsletterState = {
    status: "idle",
    message: "",
    email: "",
};

/** Brevo then sends an e-mail: its link confirms the subscription. */
export function NewsletterForm({ className }: { className?: string }) {
    const [state, formAction, pending] = useActionState(
        subscribeToNewsletter,
        INITIAL_STATE,
    );

    return (
        <form action={formAction} className={cn("relative", className)}>
            <label
                htmlFor="newsletter-email"
                className="block text-[1.375rem] leading-[1.25] font-medium sm:text-[24px]"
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
                    defaultValue={state.email}
                    aria-invalid={state.status === "error" || undefined}
                    aria-describedby="newsletter-status"
                    className="h-11 min-w-0 flex-1 bg-transparent px-3.5 text-[1.0625rem] outline-none placeholder:text-green-600"
                />
                <Button
                    type="submit"
                    disabled={pending}
                    className="px-4 text-base focus-visible:outline-focus-ring!"
                >
                    {pending ? "Envoi…" : "S’inscrire"}
                </Button>
            </div>
            {/* Trap for robots: people never see nor reach this field. */}
            <div aria-hidden="true" className="hidden">
                <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <p
                id="newsletter-status"
                role="status"
                className="mt-2.5 text-[0.9375rem] text-balance lg:absolute lg:top-full"
            >
                {state.message || (
                    <span className="text-green-200">
                        Désinscription en un clic, à tout moment.
                    </span>
                )}
            </p>
        </form>
    );
}
