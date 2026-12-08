import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import {
    defineConfig,
    mergeConfig,
} from "vitest/config";

import viteConfig from "./vite.config.ts";

export default defineConfig((configEnv) => {
    const { mode } = configEnv;
    const baseConfig = viteConfig(configEnv);

    return mergeConfig(
        baseConfig,
        defineConfig({
            test: {
                // Point Vitest to where our test files are > excluding files === performance gains
                dir: "./vitest",
                // Loads ENV variables from ENV files in ./ (root)
                env: {
                    ...loadEnv(mode, process.cwd(), ""),
                    // v4 Vitest moved away from vite-node for it's environment variable management
                    // So we need to explicitly declare the built-in Vite variables (that we use)
                    BASE_URL: baseConfig.base ?? "",
                    MODE: mode,
                },
                environment: "jsdom",
                // Prevents conflicts with Cypress types
                globals: true,
                // Ensure Vitest knows where the root is for resolving paths
                root: fileURLToPath(new URL("./", import.meta.url)),
            },
        })
    );
});
