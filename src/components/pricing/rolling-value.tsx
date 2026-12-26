/** Text that slides in, out of a blur, each time it changes. */
export function RollingValue({ children }: { children: string }) {
    return (
        <span
            key={children}
            className="inline-block motion-safe:animate-value-in"
        >
            {children}
        </span>
    );
}
