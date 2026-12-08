import { execSync } from "node:child_process";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import vueDevTools from "vite-plugin-vue-devtools";

import aliases from "./aliases.ts";
import pkg from "./package.json" with { type: "json" };

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    return {
        base: "/app/",

        build: {
            commonjsOptions: {
                transformMixedEsModules: true,
            },
            emptyOutDir: true,
            // ../ required because root is set to "src" since main.ts is in /src
            outDir: "../dist",
            reportCompressedSize: true,
            sourcemap: true,
            target: "es2023",
        },

        // NOTE: All key:value pairs should be registered in `env.d.ts`, `eslint.config.ts`, and
        // `cypress.config.ts`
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
            __VUE_PROD_DEVTOOLS__: mode !== "production",
        },

        envDir: "../",

        plugins: [
            vue({
                template: {
                    compilerOptions: {
                        isCustomElement: (tag) => {
                            return [ "highlightjs" ].includes(tag);
                        },
                    },
                },
            }),
            vueDevTools(),
        ],

        resolve: {
            alias: aliases,
        },

        root: "src",

        server: {
            port: 3000,
        },
    };
});
