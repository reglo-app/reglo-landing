/**
 * Data and calculation of the work accident cost simulator.
 *
 * Direct cost: average costs used to set the 2026 AT/MP contribution rates,
 * per national technical committee (CTN) and length of absence. Source: order
 * of 30 December 2025, appendix 2 (JO of 31 December 2025, text 101). Permanent
 * disability is not included. The table changes every year in January.
 *
 * Hidden cost (disruption, replacement, investigation...): no official figure
 * exists. It is estimated at 3 times the direct cost, the low end of the usual
 * range (3 to 5).
 */

export const COST_SOURCE_URL =
    "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053228984";

export const PREVENTION_SOURCE_URL =
    "https://osha.europa.eu/fr/themes/good-osh-is-good-for-business";

export const HIDDEN_COST_RATIO = 3;

/** Average cost in euros, from the shortest absence to the longest. */
const DIRECT_COSTS = {
    metal: [290, 526, 1779, 4877, 9105, 40378],
    construction: [330, 506, 1677, 4432, 8591, 40973],
    transport: [238, 560, 1804, 4703, 8937, 37636],
    food: [314, 458, 1482, 4001, 7519, 33685],
    chemistry: [349, 539, 1804, 4905, 9080, 39633],
    wood: [333, 513, 1685, 4375, 8282, 37387],
    retail: [252, 502, 1622, 4370, 8131, 36267],
    offices: [189, 448, 1445, 4060, 7770, 38136],
    care: [177, 393, 1284, 3476, 6549, 31915],
} as const;

export type Sector = keyof typeof DIRECT_COSTS;

export const ABSENCES = [
    "none",
    "days-15",
    "days-45",
    "days-90",
    "days-150",
    "longer",
] as const;

export type Absence = (typeof ABSENCES)[number];

export type AccidentCost = { direct: number; hidden: number; total: number };

export function estimateAccidentCost(
    sector: Sector,
    absence: Absence,
): AccidentCost {
    const direct = DIRECT_COSTS[sector][ABSENCES.indexOf(absence)];
    const hidden = direct * HIDDEN_COST_RATIO;
    return { direct, hidden, total: direct + hidden };
}
