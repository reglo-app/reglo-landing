export type Plan = {
    key: "essential" | "pro" | "premium";
    name: string;
    /** Number of employees, both ends included. */
    min: number;
    max: number;
    /** Euros per month, before tax. */
    price: number;
};

/** Same platform for everyone: the price only follows the headcount. */
export const PLANS: readonly Plan[] = [
    { key: "essential", name: "Essentiel", min: 20, max: 49, price: 149 },
    { key: "pro", name: "Pro", min: 50, max: 149, price: 299 },
    { key: "premium", name: "Premium", min: 150, max: 250, price: 499 },
];

export type Billing = "monthly" | "annual";

/** Discount for a year paid at once. */
export const ANNUAL_DISCOUNT = 0.1;

/** Euros per month, before tax, in whole euros. */
export function monthlyPrice(plan: Plan, billing: Billing): number {
    return billing === "annual"
        ? Math.round(plan.price * (1 - ANNUAL_DISCOUNT))
        : plan.price;
}

/** Paid once, before tax. */
export const SETUP_PRICE = 490;

export const INCLUDED: readonly { name: string; detail: string }[] = [
    { name: "Diagnostic", detail: "Un score pour chaque domaine QHSE" },
    { name: "Plan d’actions", detail: "Un responsable et une échéance" },
    { name: "Signalements", detail: "Un QR code à scanner sur le terrain" },
    { name: "Justificatifs", detail: "Le dossier de contrôle en un clic" },
    { name: "Veille réglementaire", detail: "Les nouveaux textes officiels" },
    { name: "Hébergement", detail: "Vos données restent en France" },
];

const range = (from: number, to: number, step: number) =>
    Array.from(
        { length: Math.floor((to - from) / step) + 1 },
        (_, index) => from + index * step,
    );

/**
 * Stops of the slider. The steps grow with the headcount, so that each plan
 * gets a fair share of the track, and stay few enough to mark each of them.
 */
export const HEADCOUNTS: readonly number[] = [
    ...range(20, 45, 5),
    ...range(50, 140, 10),
    ...range(150, 250, 25),
];

export function planFor(headcount: number): Plan {
    return PLANS.find((plan) => headcount <= plan.max) ?? PLANS[2];
}

/** Stop in the middle of a plan, used when its card is picked. */
export function middleStop(plan: Plan): number {
    const stops = HEADCOUNTS.filter((count) => planFor(count) === plan);
    return HEADCOUNTS.indexOf(stops[Math.floor(stops.length / 2)]);
}
