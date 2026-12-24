"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
    ArrowLeft02Icon,
    ArrowRight02Icon,
    SquareLock02Icon,
} from "@hugeicons/core-free-icons";

import { ChoiceCard } from "@/components/simulator/choice-card";
import { Estimate } from "@/components/simulator/estimate";
import {
    ABSENCE_CHOICES,
    ROLES,
    SECTORS,
    type Role,
} from "@/components/simulator/questions";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { type Absence, type Sector } from "@/lib/accident-cost";
import { cn } from "@/lib/utils";

const STEPS = [
    {
        title: "Quel est votre rôle\u00a0?",
        hint: "Cochez un ou plusieurs profils\u00a0: le résultat s’adapte à chacun.",
        next: "Poursuivre la simulation",
    },
    {
        title: "Quel est votre secteur\u00a0?",
        hint: "Le coût moyen d’un accident n’est pas le même partout.",
        next: "Poursuivre la simulation",
    },
    {
        title: "Quelle durée d’arrêt\u00a0?",
        hint: "Pensez à votre dernier accident, ou à celui que vous redoutez.",
        next: "Voir mon estimation",
    },
] as const;

/**
 * Three questions, then the estimate. Everything is computed in the browser:
 * no answer is stored or sent.
 */
export function Simulator() {
    const id = useId();
    const [step, setStep] = useState(0);
    const [roles, setRoles] = useState<readonly Role[]>(["manager"]);
    const [sector, setSector] = useState<Sector | null>(null);
    const [absence, setAbsence] = useState<Absence | null>(null);
    const [missing, setMissing] = useState(false);
    // The first question is there from the start: only the next ones slide in.
    const [moved, setMoved] = useState(false);

    // A new step is read from its title, and on a phone it starts from the top.
    const titleRef = useRef<HTMLHeadingElement>(null);
    const previousStep = useRef(step);
    useEffect(() => {
        if (previousStep.current === step) return;
        previousStep.current = step;
        titleRef.current?.focus();
    }, [step]);

    const goTo = (next: number) => {
        setMissing(false);
        setMoved(true);
        setStep(next);
    };
    const answered = [roles.length > 0, sector !== null, absence !== null];
    const done = step === STEPS.length;
    const current = done ? null : STEPS[step];

    return (
        <form
            noValidate
            aria-labelledby={`${id}-title`}
            onSubmit={(event) => {
                event.preventDefault();
                if (answered[step]) goTo(step + 1);
                else setMissing(true);
            }}
            className="relative flex w-full flex-col gap-5 rounded-[1.25rem] border border-line bg-white p-5 shadow-card md:gap-7 md:rounded-3xl md:px-10 md:pt-9 md:pb-8"
        >
            <div className="flex flex-col gap-5 md:flex-row-reverse md:items-start md:justify-between md:gap-8">
                <Progress step={step} />
                <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-medium text-green-600 md:text-[0.9375rem]">
                        {done
                            ? "Votre estimation"
                            : `Étape ${step + 1} sur ${STEPS.length}`}
                    </p>
                    <h3
                        ref={titleRef}
                        id={`${id}-title`}
                        tabIndex={-1}
                        className="scroll-mt-32 text-[1.625rem] leading-tight font-semibold text-brand-teal outline-none md:text-[1.75rem] md:font-bold"
                    >
                        {current?.title ?? "Ce que coûte cet accident"}
                    </h3>
                    {current && (
                        <p
                            id={`${id}-hint`}
                            className="text-base leading-snug text-green-600"
                        >
                            {current.hint}
                        </p>
                    )}
                </div>
            </div>

            {done && sector && absence ? (
                <Estimate roles={roles} sector={sector} absence={absence} />
            ) : (
                <div
                    key={step}
                    role={step === 0 ? "group" : "radiogroup"}
                    aria-labelledby={`${id}-title`}
                    aria-describedby={`${id}-hint${missing ? ` ${id}-error` : ""}`}
                    className={cn(
                        "grid gap-2.5 md:gap-4",
                        moved && "animate-step-in motion-reduce:animate-none",
                        step === 0
                            ? "md:grid-cols-3"
                            : "sm:grid-cols-2 lg:grid-cols-3",
                    )}
                >
                    {step === 0 &&
                        ROLES.map(({ value, label, description, icon }) => (
                            <ChoiceCard
                                key={value}
                                type="checkbox"
                                name={`${id}-role`}
                                label={label}
                                description={description}
                                icon={icon}
                                tall
                                checked={roles.includes(value)}
                                onChange={() => {
                                    setMissing(false);
                                    setRoles(
                                        roles.includes(value)
                                            ? roles.filter((r) => r !== value)
                                            : [...roles, value],
                                    );
                                }}
                            />
                        ))}
                    {step === 1 &&
                        SECTORS.map(({ value, label, icon }) => (
                            <ChoiceCard
                                key={value}
                                type="radio"
                                name={`${id}-sector`}
                                label={label}
                                icon={icon}
                                checked={sector === value}
                                onChange={() => {
                                    setMissing(false);
                                    setSector(value);
                                }}
                            />
                        ))}
                    {step === 2 &&
                        ABSENCE_CHOICES.map(({ value, label, icon }) => (
                            <ChoiceCard
                                key={value}
                                type="radio"
                                name={`${id}-absence`}
                                label={label}
                                icon={icon}
                                checked={absence === value}
                                onChange={() => {
                                    setMissing(false);
                                    setAbsence(value);
                                }}
                            />
                        ))}
                </div>
            )}

            {!done && (
                <div className="flex flex-col gap-4 md:flex-row-reverse md:items-center md:justify-between md:border-t md:border-green-50 md:pt-6">
                    <div className="flex flex-col gap-3 md:flex-row-reverse md:items-center">
                        <Button type="submit">
                            {current?.next}
                            <Icon icon={ArrowRight02Icon} />
                        </Button>
                        {step > 0 && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => goTo(step - 1)}
                            >
                                <Icon icon={ArrowLeft02Icon} />
                                Retour
                            </Button>
                        )}
                        <p
                            id={`${id}-error`}
                            role="alert"
                            className="text-center text-[0.9375rem] font-medium text-danger empty:hidden"
                        >
                            {missing &&
                                "Choisissez une réponse pour continuer."}
                        </p>
                    </div>
                    <p className="flex items-center justify-center gap-2 text-sm text-green-600 md:text-[0.9375rem]">
                        <Icon
                            icon={SquareLock02Icon}
                            className="size-[1.125rem] max-md:hidden"
                        />
                        <span>
                            Anonyme et sans inscription
                            <span className="max-md:hidden">
                                {" "}
                                · environ 2 minutes
                            </span>
                        </span>
                    </p>
                </div>
            )}
            {done && (
                <Button
                    type="button"
                    variant="outline"
                    className="self-center md:self-start"
                    onClick={() => goTo(0)}
                >
                    <Icon icon={ArrowLeft02Icon} />
                    Refaire la simulation
                </Button>
            )}
        </form>
    );
}

/** The step is also written in the title: these bars are only decorative. */
function Progress({ step }: { step: number }) {
    return (
        <div aria-hidden="true" className="flex shrink-0 gap-1.5 md:pt-2">
            {STEPS.map(({ title }, index) => (
                <span
                    key={title}
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-track md:w-12 md:flex-none"
                >
                    <span
                        className={cn(
                            "block h-full origin-left rounded-full bg-green-700 transition-transform duration-500 ease-out motion-reduce:transition-none",
                            index > step && "scale-x-0",
                        )}
                    />
                </span>
            ))}
        </div>
    );
}
