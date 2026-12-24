import { describe, expect, it } from "vitest";

import { estimateAccidentCost } from "@/lib/accident-cost";

describe("estimateAccidentCost", () => {
    it("adds the hidden cost to the official average cost", () => {
        expect(estimateAccidentCost("metal", "days-45")).toEqual({
            direct: 1779,
            hidden: 5337,
            total: 7116,
        });
    });

    it("uses the right row and column of the table", () => {
        expect(estimateAccidentCost("care", "none").direct).toBe(177);
        expect(estimateAccidentCost("construction", "longer").direct).toBe(
            40973,
        );
    });
});
