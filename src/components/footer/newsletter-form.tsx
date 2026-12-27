"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { MailOpen01Icon } from "@hugeicons/core-free-icons";

import { subscribeToNewsletter, type NewsletterState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const INITIAL_STATE: NewsletterState = {
    status: "idle",
    message: "",
    email: "",
};

/**
 * Brevo then sends an e-mail: its link confirms the subscription. Once it is
 * sent, the field turns into the next step, in the same place.
 */
export function NewsletterForm({ className }: { className?: string }) {
    const [state, formAction, pending] = useActionState(
        subscribeToNewsletter,
        INITIAL_STATE,
    );
    /** Answer that was closed to correct the address. */
    const [closed, setClosed] = useState<NewsletterState | null>(null);
    const sent = state.status === "sent" && state !== closed;

    const nextStepRef = useRef<HTMLDivElement>(null);
    const fieldRef = useRef<HTMLInputElement>(null);
    // The focused element disappears each time: the focus follows.
    useEffect(() => {
        if (sent) nextStepRef.current?.focus({ preventScroll: true });
    }, [sent]);
    useEffect(() => {
        if (closed) fieldRef.current?.focus({ preventScroll: true });
    }, [closed]);

    return (
        <form action={formAction} className={cn("relative", className)}>
            {sent ? (
                <>
                    <p className={cn(TITLE, "motion-safe:animate-step-in")}>
                        <span className="block text-green-200">
                            Plus qu’une étape,
                        </span>{" "}
                        <span className="block">ouvrez votre boîte mail</span>
                    </p>
                    <NextStep ref={nextStepRef} email={state.email} />
                </>
            ) : (
                <>
                    <label htmlFor="newsletter-email" className={TITLE}>
                        <span className="block text-green-200">
                            L’actualité QHSE,
                        </span>{" "}
                        <span className="block text-balance">
                            directement dans votre boîte mail
                        </span>
                    </label>
                    {/* Same focus as the inputs of the application: border and
                        halo, lighter here because the background is dark. */}
                    <div
                        className={cn(
                            BAR,
                            "bg-white transition-[border-color,box-shadow] duration-200 has-[input:focus-visible]:border-green-600 has-[input:focus-visible]:ring-4 has-[input:focus-visible]:ring-green-200/40",
                            state.status === "error" &&
                                !pending &&
                                "motion-safe:animate-shake",
                        )}
                    >
                        <input
                            ref={fieldRef}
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
                </>
            )}
            {/* Trap for robots: people never see nor reach this field. */}
            <div aria-hidden="true" className="hidden">
                <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <p
                id="newsletter-status"
                role="status"
                className="mt-2.5 text-[0.9375rem] text-balance lg:absolute lg:top-full"
            >
                {sent ? (
                    <>
                        Rien reçu ? Regardez vos spams ou{" "}
                        <button
                            type="button"
                            onClick={() => setClosed(state)}
                            className="rounded-sm font-semibold underline underline-offset-3 hover:text-green-200"
                        >
                            corrigez l’adresse
                        </button>
                        .
                    </>
                ) : state.status === "error" ? (
                    state.message
                ) : (
                    <span className="text-green-200">
                        Désinscription en un clic, à tout moment.
                    </span>
                )}
            </p>
        </form>
    );
}

const TITLE = "block text-[1.375rem] leading-[1.25] font-medium sm:text-[24px]";
/** Same size for the field and for the message that replaces it. */
const BAR =
    "relative mt-4 flex items-center rounded-[1.125rem] border border-transparent p-1.5 text-brand-teal";

/** The button seems to stretch over the whole field, then the text rises. */
function NextStep({
    ref,
    email,
}: {
    ref: React.Ref<HTMLDivElement>;
    email: string;
}) {
    return (
        <div
            ref={ref}
            tabIndex={-1}
            className={cn(BAR, "isolate gap-3 bg-white outline-none")}
        >
            <span
                aria-hidden="true"
                className="absolute -inset-px -z-10 rounded-[1.125rem] bg-green-200 motion-safe:animate-bar-fill"
            />
            <span className="flex size-11 shrink-0 items-center justify-center rounded-(--radius-button) bg-brand-teal text-white motion-safe:animate-pop">
                <Icon icon={MailOpen01Icon} className="size-5.5" />
            </span>
            <p className="min-w-0 flex-1 pr-3 leading-[1.3] motion-safe:animate-step-in motion-safe:[animation-delay:200ms] motion-safe:[animation-fill-mode:backwards]">
                <span className="block text-[0.9375rem]">
                    Cliquez sur le lien envoyé à
                </span>{" "}
                <span className="block truncate text-[1.0625rem] font-semibold">
                    {email}
                </span>
            </p>
        </div>
    );
}
