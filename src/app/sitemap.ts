import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/** The site has a single page: add the next ones here. */
export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: SITE_URL }];
}
