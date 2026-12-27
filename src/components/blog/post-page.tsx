import { Fragment } from "react";
import Image from "next/image";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import * as motion from "motion/react-client";

import { formatPostDate, type Post } from "@/components/blog/posts";
import { ReadingBar } from "@/components/blog/reading-bar";
import { RisingText } from "@/components/blog/rising-text";
import { VideoPlayer } from "@/components/blog/video-player";
import { ZoomingPicture } from "@/components/blog/zooming-picture";
import { reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionBadge } from "@/components/ui/section-badge";
import { NEWS_URL } from "@/lib/links";

/** The picture and the video have the same size. */
const MEDIA_FRAME =
    "relative aspect-video overflow-hidden rounded-2xl bg-green-50 md:rounded-3xl xl:rounded-4xl";
const MEDIA_SIZES = "(min-width: 68rem) 64rem, 100vw";

/** Style of the text, so that the posts only contain plain HTML. */
const PROSE = [
    "text-lg leading-[1.7] text-pretty xl:text-[1.1875rem]",
    "[&>*+*]:mt-5",
    "[&_h2]:mt-12! [&_h2]:text-2xl [&_h2]:leading-[1.25] [&_h2]:font-semibold [&_h2]:tracking-[-0.01em] [&_h2]:text-balance md:[&_h2]:text-[1.75rem]",
    "[&_h2+*]:mt-3!",
    "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-brand-green",
    "[&_strong]:font-semibold",
    "[&_a]:font-medium [&_a]:underline [&_a]:decoration-brand-green [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-teal",
].join(" ");

/**
 * Article, interview...: badge, title, date, large media, then the text. The
 * top of the page is animated in CSS, so that it does not wait for the scripts.
 */
export function PostPage({ post }: { post: Post }) {
    const { type, icon, title, date, media, Content } = post;

    return (
        <article className="px-5 pt-28 pb-20 md:pt-36 md:pb-28">
            <ReadingBar />
            <header className="mx-auto flex max-w-[50rem] flex-col items-center text-center">
                <div className="animate-word-in motion-reduce:animate-none">
                    <SectionBadge icon={icon}>{type}</SectionBadge>
                </div>
                <h1 className="mt-5 text-[min(8.4vw,3.25rem)] leading-[1.14] font-semibold tracking-[-0.02em] text-balance md:mt-6">
                    <TitleWords title={title} />
                </h1>
                <time
                    dateTime={date}
                    className="mt-4 animate-word-in text-base font-medium text-green-700 [animation-delay:500ms] motion-reduce:animate-none md:mt-5 md:text-lg"
                >
                    {formatPostDate(date)}
                </time>
            </header>

            <figure className="animate-media-in motion-reduce:animate-none [animation-delay:350ms] mx-auto mt-9 max-w-[64rem] md:mt-12">
                <div className={MEDIA_FRAME}>
                    {media.kind === "video" ? (
                        <VideoPlayer
                            youtubeId={media.youtubeId}
                            title={media.title}
                            poster={media.image}
                            sizes={MEDIA_SIZES}
                        />
                    ) : (
                        <ZoomingPicture>
                            <Image
                                src={media.image}
                                alt={media.alt}
                                fill
                                preload
                                sizes={MEDIA_SIZES}
                                className="object-cover"
                            />
                        </ZoomingPicture>
                    )}
                </div>
                {media.kind === "video" && (
                    <figcaption className="mt-3 text-center text-[0.9375rem] leading-normal text-balance text-green-700">
                        {media.caption}
                    </figcaption>
                )}
            </figure>

            <RisingText
                className={`mx-auto mt-10 max-w-[44rem] md:mt-14 ${PROSE}`}
            >
                <Content />
            </RisingText>

            <motion.div
                {...reveal()}
                className="mt-14 flex justify-center md:mt-18"
            >
                <Button asChild variant="outline" className="group/back">
                    <a href={NEWS_URL}>
                        <Icon
                            icon={ArrowLeft02Icon}
                            className="transition-transform duration-300 ease-out group-hover/back:-translate-x-1 motion-reduce:transition-none"
                        />
                        Toutes nos actualités
                    </a>
                </Button>
            </motion.div>
        </article>
    );
}

/**
 * The words come in one after the other. Those joined by a no-break space stay
 * on the same line.
 */
function TitleWords({ title }: { title: string }) {
    const groups = title.split(" ").map((group) => group.split("\u00a0"));
    const rank = (group: number, word: number) =>
        groups.slice(0, group).flat().length + word;

    return groups.map((words, group) => (
        <Fragment key={group}>
            {group > 0 && " "}
            <span className="whitespace-nowrap">
                {words.map((word, index) => (
                    <Fragment key={index}>
                        {index > 0 && "\u00a0"}
                        <span
                            style={{
                                animationDelay: `${80 + rank(group, index) * 45}ms`,
                            }}
                            className="inline-block animate-word-in motion-reduce:animate-none"
                        >
                            {word}
                        </span>
                    </Fragment>
                ))}
            </span>
        </Fragment>
    ));
}
