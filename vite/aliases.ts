import { fileURLToPath, URL } from "node:url";

export default {
    "@": fileURLToPath(new URL(".", import.meta.url)),
    "@agg": fileURLToPath(new URL("./src/agg", import.meta.url)),
    "@core": fileURLToPath(new URL("./src/core", import.meta.url)),
    "@coreApi": fileURLToPath(new URL("./src/core/api", import.meta.url)),
    "@coreBase": fileURLToPath(new URL("./src/core/components/base", import.meta.url)),
    "@coreStyles": fileURLToPath(new URL("./src/core/styles", import.meta.url)),
    "@coreTypes": fileURLToPath(new URL("./src/core/types", import.meta.url)),
    "@coreUtilities": fileURLToPath(new URL("./src/core/utility", import.meta.url)),
    "@cypress": fileURLToPath(new URL("./cypress", import.meta.url)),
    "@modules": fileURLToPath(new URL("./src/modules", import.meta.url)),
    "@src": fileURLToPath(new URL("./src", import.meta.url)),
    "@vitest": fileURLToPath(new URL("./vitest", import.meta.url)),
};
