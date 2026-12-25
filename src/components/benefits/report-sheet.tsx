import { Logo } from "@/components/layout/logo";
import { Icon } from "@/components/ui/icon";
import { DOMAINS, type Domain } from "@/lib/domains";
import { cn } from "@/lib/utils";

const GLOBAL_SCORE = 73;

/** Same demo company and scores as the dashboard shown in the hero. */
const SCORES: Record<
    Domain["key"],
    { label: string; score: number; barClass: string }
> = {
    quality: { label: "Qualité", score: 85, barClass: "bg-quality" },
    hygiene: { label: "Hygiène-Santé", score: 71, barClass: "bg-hygiene" },
    safety: { label: "Sécurité", score: 66, barClass: "bg-safety" },
    environment: {
        label: "Environnement",
        score: 68,
        barClass: "bg-environment",
    },
};

const RING_RADIUS = 42;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

type ReportSheetProps = {
    /** The sheet rises when its panel opens. */
    raised: boolean;
    className?: string;
};

/**
 * Top of the diagnostic report that the application exports as a PDF. The
 * bottom of the sheet is meant to be cut by the panel. Decorative: the text of
 * the panel already says what it shows.
 */
export function ReportSheet({ raised, className }: ReportSheetProps) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "text-brand-teal transition-transform duration-700 ease-(--ease-shrink) motion-reduce:transition-none",
                raised ? "translate-y-0" : "translate-y-1/4",
                className,
            )}
        >
            <div className="absolute inset-0 -rotate-5 rounded-2xl bg-white/45" />
            <div className="relative flex rotate-3 flex-col gap-4 rounded-2xl bg-white p-5 pb-12 shadow-card">
                <div className="flex items-center justify-between border-b border-line pb-3.5 text-xs text-green-600">
                    <Logo className="h-5 w-auto text-brand-teal xl:w-auto" />
                    Diagnostic QHSE
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-brand-gradient p-4 text-white">
                    <ScoreRing />
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs">Atelier Démo</span>
                        <span className="text-xl leading-tight font-bold">
                            Maîtrisé
                        </span>
                    </div>
                </div>

                <ul className="flex flex-col gap-3.5">
                    {DOMAINS.map(({ key, icon }) => {
                        const { label, score, barClass } = SCORES[key];
                        return (
                            <li key={key} className="flex flex-col gap-1.5">
                                <span className="flex items-center gap-2 text-[0.8125rem] leading-none">
                                    <Icon icon={icon} className="size-4" />
                                    {label}
                                    <span className="ml-auto font-bold">
                                        {score}
                                    </span>
                                </span>
                                <span className="h-1.5 overflow-hidden rounded-full bg-green-100">
                                    <span
                                        className={cn(
                                            "block h-full rounded-full",
                                            barClass,
                                        )}
                                        style={{ width: `${score}%` }}
                                    />
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex flex-col gap-3 border-t border-line pt-4 text-[0.8125rem] leading-none font-bold">
                    Points à améliorer en priorité
                    <span className="h-2 w-11/12 rounded-full bg-green-100" />
                    <span className="h-2 w-2/3 rounded-full bg-green-100" />
                </div>
            </div>
        </div>
    );
}

function ScoreRing() {
    return (
        <span className="relative flex size-16 shrink-0 items-center justify-center text-2xl font-bold">
            <svg
                viewBox="0 0 100 100"
                fill="none"
                className="absolute inset-0 size-full -rotate-90"
            >
                <circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    strokeWidth="9"
                    className="stroke-white/25"
                />
                <circle
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={RING_LENGTH}
                    strokeDashoffset={RING_LENGTH * (1 - GLOBAL_SCORE / 100)}
                    className="stroke-brand-yellow"
                />
            </svg>
            {GLOBAL_SCORE}
        </span>
    );
}
