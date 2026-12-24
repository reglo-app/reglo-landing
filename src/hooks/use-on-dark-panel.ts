import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
        window.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
    };
}

/**
 * True while a panel marked with `data-dark-panel` is under the line at `y`
 * pixels from the top of the window. The page starts on the hero, a dark one.
 */
export function useOnDarkPanel(y: number) {
    return useSyncExternalStore(
        subscribe,
        () =>
            Array.from(document.querySelectorAll("[data-dark-panel]")).some(
                (panel) => {
                    const { top, bottom } = panel.getBoundingClientRect();
                    return top <= y && bottom > y;
                },
            ),
        () => true,
    );
}
