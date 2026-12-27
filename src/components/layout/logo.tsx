import { cn } from "@/lib/utils";

/** The four shapes of the symbol, also used by the opening of the page. */
export const LOGO_SHAPES = {
    front: "M54 32.226L29.407 15.0352C28.0609 14.094 26.2162 14.3747 25.2088 15.6746C24.2519 16.9076 24.3591 18.6613 25.4575 19.7682L47.5223 42.0012L54.0012 32.2272L54 32.226Z",
    back: "M9.13772 28.073L9.94805 40.0892L17.7102 36.9182L26.4058 33.5542C26.9563 33.3415 27.4513 32.9915 27.806 32.5178C27.8085 32.5154 27.8109 32.5117 27.8122 32.5092C29.2309 30.6034 29.0966 27.9468 27.6004 26.1016L26.1632 24.6088L6.47522 6.0712L0 16.1421L17.0156 27.4398L9.13649 28.073H9.13772Z",
    head: "M23.1189 13.53L21.2778 13.1862C17.0821 12.4021 14.3149 8.35053 15.0957 4.13693L15.8642 0L17.7053 0.343816C21.901 1.12792 24.6682 5.1795 23.8874 9.39311L23.1202 13.5288L23.1189 13.53Z",
    arm: "M49.36 15.2875C49.8477 4.68852 40.0622 8.57314 30.9922 13.1269C30.9922 13.1269 48.9191 24.8822 49.36 15.2875Z",
};

/** Symbol of the brand, in the colour of the text around it. */
export function Logo({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 54 42"
            fill="currentColor"
            className={cn("h-auto w-[2.875rem] xl:w-[3.375rem]", className)}
        >
            {Object.values(LOGO_SHAPES).map((shape) => (
                <path key={shape} d={shape} />
            ))}
        </svg>
    );
}
