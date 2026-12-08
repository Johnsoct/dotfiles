import { execSync } from "node:child_process";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "cypress";
import cypressSplit from "cypress-split";

import aliases from "./aliases";
import pkg from "./package.json" with { type: "json" };

export default defineConfig({
    allowCypressEnv: false,
    component: {
        devServer: {
            bundler: "vite",

            framework: "vue",

            viteConfig: {
                define: {
                    __APP_VERSION__: JSON.stringify(pkg.version),
                    __BRANCH__: JSON.stringify(
                        execSync("git rev-parse --abbrev-ref HEAD")
                            .toString()
                            .trim()
                    ),
                    __COMMIT__: JSON.stringify(
                        execSync("git rev-parse --short HEAD")
                            .toString()
                            .trim()
                    ),
                    // If we don't declare the VITE_BASE_API_URL, all request will be
                    // uninterceptable, but the actual value doesn't matter as long as our
                    // interceptor url matchers don't use absolute URLs
                    "import.meta.env.VITE_BASE_API_URL": JSON.stringify("https://localhost:1111"),
                    // Needs to match the default company in the .env file.
                    "import.meta.env.VITE_DEFAULT_COMPANY": JSON.stringify("OMN"),
                },

                optimizeDeps: {
                    // Pre-bundle always-used node_modules deps
                    include: [
                        "@fortawesome/vue-fontawesome",
                    ],
                },

                plugins: [
                    vue(),
                ],

                resolve: {
                    alias: aliases,
                },

                // WARN: START do not modify
                // WARN: START do not modify
                // WARN: START do not modify
                server: {
                    port: 3001,
                },
                // WARN: END do not modify
                // WARN: END do not modify
                // WARN: END do not modify
            },
        },
        fixturesFolder: "cypress/fixtures",
        indexHtmlFile: "cypress/support/componentIndex.html",
        setupNodeEvents (on, config ) {
            cypressSplit(on, config);

            return config;
        },
        specPattern: [
            "**/*.cy.ts",
        ],
        supportFile: "cypress/support/component.ts",
    },
    defaultBrowser: "electron",
    screenshotsFolder: "cypress/screenshots",
});
