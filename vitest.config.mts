import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig, type Plugin } from "vitest/config";

/** Like Next.js, an imported image is an object with its size, not a URL. */
const staticImages: Plugin = {
    name: "static-images",
    enforce: "pre",
    load(id) {
        if (!/\.(png|jpe?g|webp)$/.test(id)) return null;
        return `export default { src: "/test-image.png", width: 100, height: 50 };`;
    },
};

export default defineConfig({
    plugins: [staticImages, tsconfigPaths(), react()],
    test: {
        environment: "jsdom",
        include: ["src/**/*.test.{ts,tsx}"],
        setupFiles: ["src/test/setup.ts"],
    },
});
