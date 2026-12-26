import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

describe("search engines", () => {
    it("announces the sitemap with an absolute address", () => {
        expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`);
        expect(sitemap().map(({ url }) => url)).toEqual([SITE_URL]);
    });

    it("keeps the title and the description short enough to be shown", () => {
        expect(SITE_TITLE.length).toBeLessThanOrEqual(60);
        expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
    });
});
