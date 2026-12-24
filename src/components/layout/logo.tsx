import Image from "next/image";
import { cn } from "@/lib/utils";

/** White symbol of the brand, for green backgrounds. */
export function Logo({ className }: { className?: string }) {
    return (
        <Image
            src="/brand/logo-white.svg"
            alt=""
            width={54}
            height={42}
            className={cn("h-auto w-[2.875rem] xl:w-[3.375rem]", className)}
        />
    );
}
