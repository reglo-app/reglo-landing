"use client";

import { useRef } from "react";
import Image from "next/image";
import {
    motion,
    useScroll,
    useTransform,
    type MotionStyle,
    type MotionValue,
} from "motion/react";
import {
    Calendar03Icon,
    FileValidationIcon,
    HandIcon,
    MenuCollapseIcon,
    Search01Icon,
} from "@hugeicons/core-free-icons";

import expert from "@/assets/support/expert.webp";
import { Icon, type IconSvg } from "@/components/ui/icon";
import { useInView } from "@/hooks/use-in-view";

/**
 * Glass tiles behind the laptop and the character, from back to front. Centre
 * in % of the picture. The character hides part of the first two, but never
 * the whole icon. `drift`: pixels travelled while the banner crosses the window;
 * the further back, the further it goes.
 */
type Tile = {
    x: number;
    y: number;
    rotate: number;
    drift: number;
    icon: IconSvg;
};

const TILES: Tile[] = [
    { x: 84.5, y: 11, rotate: 20, drift: 70, icon: FileValidationIcon },
    { x: 65.5, y: 22, rotate: 7.8, drift: 34, icon: HandIcon },
    { x: 49.2, y: 10, rotate: 7.8, drift: 54, icon: MenuCollapseIcon },
    { x: 22.2, y: 41, rotate: -13.6, drift: 44, icon: Calendar03Icon },
    { x: 38.4, y: 30, rotate: -3.2, drift: 22, icon: Search01Icon },
];

/**
 * The tiles fan out from behind the laptop when the banner gets on screen, then
 * drift at different speeds with the scroll.
 */
export function SupportIllustration() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    return (
        <div
            ref={ref}
            data-away={!inView || undefined}
            className="group/fan relative mx-auto mt-16 w-full max-w-[34rem] max-sm:-mx-6 max-sm:w-[calc(100%+3rem)] sm:mt-20 lg:absolute lg:-right-[1%] lg:bottom-0 lg:mt-0 lg:w-[51%] lg:max-w-none"
        >
            {TILES.map((tile, index) => (
                <GlassTile
                    key={tile.x}
                    tile={tile}
                    index={index}
                    progress={scrollYProgress}
                />
            ))}
            <Image
                src={expert}
                alt=""
                sizes="(min-width: 64rem) 42rem, (min-width: 40rem) 34rem, 100vw"
                className="relative h-auto w-full max-sm:rounded-b-3xl"
            />
        </div>
    );
}

function GlassTile({
    tile: { x, y, rotate, drift, icon },
    index,
    progress,
}: {
    tile: Tile;
    index: number;
    progress: MotionValue<number>;
}) {
    const lift = useTransform(progress, [0, 1], [drift, -drift]);

    return (
        <motion.span
            data-motion="reveal"
            aria-hidden="true"
            style={
                {
                    y: lift,
                    left: `${x}%`,
                    top: `${y}%`,
                    "--turn": `${rotate}deg`,
                    "--home": `${(45 - x) * 2.5}%`,
                    transitionDelay: `${index * 60}ms`,
                } as MotionStyle
            }
            className="absolute flex aspect-[155/160] w-[20.6%] -translate-1/2 rotate-(--turn) items-center justify-center rounded-[14%/13.5%] bg-white/20 inset-ring inset-ring-white/20 backdrop-blur-sm transition-[translate,rotate,opacity] duration-900 ease-(--ease-shrink) motion-safe:group-data-away/fan:translate-x-[calc(-50%+var(--home))] motion-safe:group-data-away/fan:translate-y-0 motion-safe:group-data-away/fan:rotate-0 motion-safe:group-data-away/fan:opacity-0"
        >
            <Icon icon={icon} strokeWidth={1.75} className="size-1/2" />
        </motion.span>
    );
}
