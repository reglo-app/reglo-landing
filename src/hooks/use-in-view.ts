import { useEffect, useState, type RefObject } from "react";

/** True while at least a third of the element is on the screen. */
export function useInView(ref: RefObject<Element | null>) {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.33 },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);

    return inView;
}
