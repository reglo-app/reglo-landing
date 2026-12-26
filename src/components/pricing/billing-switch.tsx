import { ANNUAL_DISCOUNT, type Billing } from "@/components/pricing/plans";

const CHOICES: readonly { value: Billing; label: string }[] = [
    { value: "monthly", label: "Mensuel" },
    { value: "annual", label: "Annuel" },
];

type BillingSwitchProps = {
    billing: Billing;
    onChange: (billing: Billing) => void;
};

/** Two radio buttons; the white shape slides behind the picked one. */
export function BillingSwitch({ billing, onChange }: BillingSwitchProps) {
    return (
        <fieldset className="group/billing relative grid h-14 grid-cols-2 rounded-2xl bg-green-100 p-1.5 md:h-16">
            <legend className="sr-only">Paiement</legend>
            <span
                aria-hidden="true"
                className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-[0.625rem] bg-white transition-transform duration-400 ease-(--ease-shrink) group-has-[[value=annual]:checked]/billing:translate-x-full motion-reduce:transition-none"
            />
            {CHOICES.map(({ value, label }) => (
                <label
                    key={value}
                    className="group/choice relative flex cursor-pointer items-center justify-center gap-2 rounded-[0.625rem] px-4 font-medium whitespace-nowrap has-focus-visible:outline-2 has-focus-visible:outline-focus-ring"
                >
                    <input
                        type="radio"
                        name="billing"
                        value={value}
                        checked={billing === value}
                        onChange={() => onChange(value)}
                        className="sr-only"
                    />
                    {label}
                    {value === "annual" && (
                        <span className="rounded-md bg-green-200 px-1.5 py-0.5 text-sm font-semibold transition-colors duration-300 group-has-checked/choice:bg-brand-yellow motion-reduce:transition-none">
                            −{ANNUAL_DISCOUNT * 100}&nbsp;%
                        </span>
                    )}
                </label>
            ))}
        </fieldset>
    );
}
