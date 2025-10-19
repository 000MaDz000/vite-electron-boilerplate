import { defineConfig } from "vite"
import react from "@vitejs/plugin-react-swc"
import electron from "vite-plugin-electron"
import path from "path"
/**
 * output structure
    /dist
        /renderer
        /main
        / { all of electron builder outputs }
 */

export default defineConfig({
    root: path.resolve(__dirname, "src/renderer"), // root front end React
    plugins: [
        react(),

        electron({
            entry: path.resolve(__dirname, "src/main/index.ts"), // main process
            onstart(options) {
                options.startup() // Dev mode: runs Electron + hot reload main
            },
            vite: {
                build: {
                    outDir: path.resolve(__dirname, "dist/main"),
                    minify: false,
                    rollupOptions: {
                        external: ["electron"], // don't include electron
                    },
                    lib: {
                        entry: path.resolve(__dirname, "src/main/index.ts"),
                        formats: ['cjs'],
                    },
                },
            },
        }),
    ],

    build: {
        outDir: path.resolve(__dirname, "dist/renderer"), // build front end
        emptyOutDir: true,
    },

    resolve: {
        alias: {
            "@renderer": path.resolve(__dirname, "src/renderer"),
            "@main": path.resolve(__dirname, "src/main"),
        },
    },
})
