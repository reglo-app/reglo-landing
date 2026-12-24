import { type ReactNode } from "react";

import { Icon, type IconSvg } from "@/components/ui/icon";

/** Small label above the title of a section. */
export function SectionBadge({
    icon,
    children,
}: {
    icon: IconSvg;
    children: ReactNode;
}) {
    return (
        <p className="flex items-center gap-2 rounded-full border border-line bg-green-50 py-2 pr-4 pl-3.5 text-[0.9375rem] leading-[1.1875rem] font-semibold text-green-800">
            <Icon icon={icon} className="size-[1.125rem]" />
            {children}
        </p>
    );
}
