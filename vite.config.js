import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
    base: "./",
    build: {
        rolldownOptions: {
            input: {
                index: resolve(import.meta.dirname, "index.html"),
                catalog: resolve(import.meta.dirname, "catalog.html"),
                detail: resolve(import.meta.dirname, "detail.html"),
                collection: resolve(import.meta.dirname, "collection.html"),
                checkout: resolve(import.meta.dirname, "checkout.html")
            }
        }
    }
});