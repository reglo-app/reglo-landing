import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { PostPage } from "@/components/blog/post-page";
import {
    ARTICLE_POST,
    formatPostDate,
    INTERVIEW_POST,
    POSTS,
} from "@/components/blog/posts";
import { NEWS_URL } from "@/lib/links";

describe("PostPage", () => {
    it.each(POSTS)("shows the badge, the title and the date: $slug", (post) => {
        render(<PostPage post={post} />);

        expect(screen.getByText(post.type)).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { level: 1, name: post.title }),
        ).toBeInTheDocument();
        expect(screen.getByText(formatPostDate(post.date))).toHaveAttribute(
            "datetime",
            post.date,
        );
        expect(
            screen.getByRole("link", { name: "Toutes nos actualités" }),
        ).toHaveAttribute("href", NEWS_URL);
    });

    it("describes the picture of the article", () => {
        render(<PostPage post={ARTICLE_POST} />);

        expect(
            screen.getByRole("img", {
                name: /grille d’évaluation des risques/,
            }),
        ).toBeInTheDocument();
    });

    it("only loads the YouTube player once the video is started", async () => {
        const user = userEvent.setup();
        const { container } = render(<PostPage post={INTERVIEW_POST} />);
        expect(container.querySelector("iframe")).toBeNull();

        await user.click(screen.getByRole("button", { name: /Lire la vidéo/ }));

        const player = screen.getByTitle(/Réglo, la solution/);
        const url = new URL(player.getAttribute("src") ?? "");
        expect(url.hostname).toBe("www.youtube-nocookie.com");
        expect(url.pathname).toBe("/embed/ESXjOm62K1A");
    });
});

describe("formatPostDate", () => {
    it("writes the date in French", () => {
        expect(formatPostDate("2026-12-27")).toBe("27 décembre 2026");
    });
});
