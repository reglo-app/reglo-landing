import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no matchMedia: the tests run as on a small screen.
window.matchMedia = (query: string) =>
    Object.assign(new EventTarget(), {
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
    });

// Nor IntersectionObserver: nothing is ever seen as on screen.
window.IntersectionObserver = class {
    unobserve() {}
    observe() {}
    disconnect() {}
} as unknown as typeof IntersectionObserver;

afterEach(() => {
    cleanup();
});
