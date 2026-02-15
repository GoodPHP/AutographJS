import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    react: "src/react.ts",
    vue: "src/vue-entry.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: false,
  clean: true,
  treeshake: true,
  external: ["react", "react-dom", "vue"],
  minify: true,
  banner: {
    js: "/*! autographjs v1.0.0 */",
  },
});
