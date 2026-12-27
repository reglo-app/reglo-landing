import type { MetadataRoute } from "next";

import { postPath, POSTS } from "@/components/blog/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL },
        ...POSTS.map((post) => ({
            url: `${SITE_URL}${postPath(post)}`,
            lastModified: post.date,
        })),
    ];
}
