"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { PlayIcon } from "@hugeicons/core-free-icons";

import { ZoomingPicture } from "@/components/blog/zooming-picture";
import { Icon } from "@/components/ui/icon";

type VideoPlayerProps = {
    youtubeId: string;
    title: string;
    poster: StaticImageData;
    sizes: string;
};

/**
 * YouTube video that fills its frame. Nothing is requested from YouTube, and
 * no cookie is set, before the visitor starts it.
 */
export function VideoPlayer({
    youtubeId,
    title,
    poster,
    sizes,
}: VideoPlayerProps) {
    const [started, setStarted] = useState(false);

    if (started) {
        return (
            <iframe
                // The button that had the focus is gone: hand it to the player.
                ref={(player) => player?.focus()}
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&hl=fr`}
                title={title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 size-full"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Lire la vidéo : ${title}`}
            className="group/play absolute inset-0 flex size-full items-center justify-center rounded-[inherit] focus-visible:-outline-offset-4"
        >
            <ZoomingPicture>
                <Image
                    src={poster}
                    alt=""
                    fill
                    preload
                    sizes={sizes}
                    className="object-cover"
                />
            </ZoomingPicture>
            <span className="relative flex size-14 items-center justify-center rounded-full bg-brand-yellow text-brand-teal shadow-capture transition-transform duration-500 ease-(--ease-bounce) group-hover/play:scale-110 motion-reduce:transition-none md:size-20">
                <Icon
                    icon={PlayIcon}
                    className="size-6 fill-current md:size-8"
                />
            </span>
        </button>
    );
}
