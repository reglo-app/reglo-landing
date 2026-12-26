import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Only what the server needs, for the Docker image.
    output: "standalone",
    images: {
        // 90: the product screenshots contain small text.
        qualities: [75, 90],
        formats: ["image/avif", "image/webp"],
    },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
