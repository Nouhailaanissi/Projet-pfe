import fs from "fs";
import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";

const resolveTanstackEntry = (specifier: string) =>
  path.resolve(__dirname, "node_modules", "@tanstack", "start-client-core", "dist", "esm", "fake-entries", specifier);

const tanstackStartAliasesPlugin = () => ({
  name: "tanstack-start-aliases",
  enforce: "pre",
  resolveId(id: string) {
    if (id === "#tanstack-start-entry") {
      return "\0tanstack-start-entry";
    }
    if (id === "#tanstack-router-entry") {
      return "\0tanstack-router-entry";
    }
    if (id === "#tanstack-start-plugin-adapters") {
      return path.resolve(__dirname, "node_modules", "@tanstack", "start-client-core", "dist", "esm", "empty-plugin-adapters.js");
    }
    if (id === "#tanstack-start-server-fn-resolver") {
      return path.resolve(__dirname, "node_modules", "@tanstack", "start-server-core", "dist", "esm", "fake-start-server-fn-resolver.js");
    }
    if (id === "tanstack-start-manifest:v") {
      return "\0tanstack-start-manifest:v";
    }
    return null;
  },
  load(id: string) {
    if (id === "\0tanstack-start-entry") {
      return fs.readFileSync(resolveTanstackEntry("start.js"), "utf8");
    }
    if (id === "\0tanstack-router-entry") {
      return fs.readFileSync(resolveTanstackEntry("router.js"), "utf8");
    }
    if (id === "\0tanstack-start-manifest:v") {
      return `export const tsrStartManifest = () => ({ routes: { __root__: { preloads: ["/@id/virtual:tanstack-start-client-entry"], scripts: [{ attrs: { type: 'module', async: true, src: '/@id/virtual:tanstack-start-client-entry' } }] } } });`;
    }
    return null;
  }
});

export default defineConfig({
  plugins: [tanstackStartAliasesPlugin(), ...tanstackStart(), react(), tsconfigPaths(), tailwindcss(), cloudflare()],
  optimizeDeps: {
    noDiscovery: true,
    include: [
      "recharts",
      "lodash",
      "lodash/get",
      "lodash/isString",
      "lodash/isNaN",
      "lodash/isNumber",
      "lodash/isNil",
    ],
    exclude: [
      "@tanstack/start-server-core",
      "@tanstack/start-client-core",
      "@tanstack/react-start",
    ],
    esbuildOptions: {
      external: [
        "#tanstack-start-entry",
        "#tanstack-router-entry",
        "tanstack-start-manifest:v",
      ],
    },
  },
  resolve: {
    alias: {
      "#tanstack-start-entry": resolveTanstackEntry("start.js"),
      "#tanstack-router-entry": resolveTanstackEntry("router.js"),
      "#tanstack-start-plugin-adapters": path.resolve(__dirname, "node_modules", "@tanstack", "start-client-core", "dist", "esm", "empty-plugin-adapters.js"),
      "#tanstack-start-server-fn-resolver": path.resolve(__dirname, "node_modules", "@tanstack", "start-server-core", "dist", "esm", "fake-start-server-fn-resolver.js"),
      "tanstack-start-manifest:v": path.resolve(__dirname, "tanstack-start-manifest.js"),
    },
  },
  server: {
    host: "localhost",
    port: 8080,
    strictPort: true,
    hmr: false,
    proxy: {
      "/api": {
        target: "http://localhost:8081",
        changeOrigin: true,
      },
    },
  },
});
