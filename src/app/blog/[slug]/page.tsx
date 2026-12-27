import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostPage } from "@/components/blog/post-page";
import { postPath, POSTS } from "@/components/blog/posts";
import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SITE_NAME } from "@/lib/site";

/** Only the posts of the list exist: any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
    return POSTS.map(({ slug }) => ({ slug }));
}

async function findPost(params: PageProps<"/blog/[slug]">["params"]) {
    const { slug } = await params;
    return POSTS.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({
    params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
    const post = await findPost(params);
    const { title, description, date, media } = post;

    return {
        title,
        description,
        alternates: { canonical: postPath(post) },
        openGraph: {
            type: "article",
            locale: "fr_FR",
            siteName: SITE_NAME,
            title,
            description,
            url: postPath(post),
            publishedTime: date,
            images: [
                {
                    url: media.image.src,
                    width: media.image.width,
                    height: media.image.height,
                },
            ],
        },
        twitter: { card: "summary_large_image" },
    };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
    const post = await findPost(params);

    return (
        <>
            <SiteHeader startsOnDark={false} />
            <main>
                <PostPage post={post} />
            </main>
            <SiteFooter />
        </>
    );
}
