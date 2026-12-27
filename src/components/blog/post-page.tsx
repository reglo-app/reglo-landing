import Image from "next/image";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";

import { formatPostDate, type Post } from "@/components/blog/posts";
import { VideoPlayer } from "@/components/blog/video-player";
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

/** Article, interview...: badge, title, date, large media, then the text. */
export function PostPage({ post }: { post: Post }) {
    const { type, icon, title, date, media, Content } = post;

    return (
        <article className="px-5 pt-28 pb-20 md:pt-36 md:pb-28">
            <header className="mx-auto flex max-w-[50rem] flex-col items-center text-center">
                <SectionBadge icon={icon}>{type}</SectionBadge>
                <h1 className="mt-5 text-[min(8.4vw,3.25rem)] leading-[1.14] font-semibold tracking-[-0.02em] text-balance md:mt-6">
                    {title}
                </h1>
                <time
                    dateTime={date}
                    className="mt-4 text-base font-medium text-green-700 md:mt-5 md:text-lg"
                >
                    {formatPostDate(date)}
                </time>
            </header>

            <figure className="mx-auto mt-9 max-w-[64rem] md:mt-12">
                <div className={MEDIA_FRAME}>
                    {media.kind === "video" ? (
                        <VideoPlayer
                            youtubeId={media.youtubeId}
                            title={media.title}
                            poster={media.image}
                            sizes={MEDIA_SIZES}
                        />
                    ) : (
                        <Image
                            src={media.image}
                            alt={media.alt}
                            fill
                            preload
                            sizes={MEDIA_SIZES}
                            className="object-cover"
                        />
                    )}
                </div>
                {media.kind === "video" && (
                    <figcaption className="mt-3 text-center text-[0.9375rem] leading-normal text-balance text-green-700">
                        {media.caption}
                    </figcaption>
                )}
            </figure>

            <div className={`mx-auto mt-10 max-w-[44rem] md:mt-14 ${PROSE}`}>
                <Content />
            </div>

            <div className="mt-14 flex justify-center md:mt-18">
                <Button asChild variant="outline">
                    <a href={NEWS_URL}>
                        <Icon icon={ArrowLeft02Icon} />
                        Toutes nos actualités
                    </a>
                </Button>
            </div>
        </article>
    );
}
