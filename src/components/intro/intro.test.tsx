import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { INTRO_SCRIPT } from "@/components/intro/intro";
import { Opening } from "@/components/intro/opening";

const root = document.documentElement;

/** Loads the page: first visit, reload or link followed from another page. */
function load(type: "navigate" | "reload", hash = "") {
    delete root.dataset.intro;
    window.location.hash = hash;
    vi.spyOn(performance, "getEntriesByType").mockReturnValue([
        { type } as PerformanceNavigationTiming,
    ]);
    new Function(INTRO_SCRIPT)();
}

describe("opening of the home page", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        sessionStorage.clear();
    });
    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        window.location.hash = "";
        delete root.dataset.intro;
    });

    it("plays on the first visit and on a reload", () => {
        load("navigate");
        expect(root.dataset.intro).toBeUndefined();

        load("reload");
        expect(root.dataset.intro).toBeUndefined();
    });

    it("does not play again when coming back from an article", () => {
        load("navigate");
        load("navigate");

        expect(root.dataset.intro).toBe("skip");
    });

    it("does not hide the section a link leads to", () => {
        load("navigate", "#tarifs");

        expect(root.dataset.intro).toBe("skip");
    });

    it("shows the page when its scripts never start", () => {
        load("navigate");
        vi.advanceTimersByTime(6000);

        expect(root.dataset.intro).toBe("static");
    });

    it("leaves the page alone once its scripts run", () => {
        load("navigate");
        const { container } = render(<Opening>Page</Opening>);

        expect(container).toHaveTextContent("Page");
        expect(container.querySelector("[data-curtain]")).toHaveAttribute(
            "aria-hidden",
            "true",
        );

        act(() => vi.advanceTimersByTime(6000));
        expect(root.dataset.intro).toBe("play");
    });
});
