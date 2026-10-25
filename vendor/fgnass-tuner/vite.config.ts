import preact from "@preact/preset-vite";
import { defineConfig } from "vite";

const instrument = process.env.VITE_TUNER_INSTRUMENT ?? "guitar";
const assetName = instrument === "guitar" ? "guitar-tuner" : `${instrument}-tuner`;

export default defineConfig({
  base: `/assets/${assetName}/`,
  plugins: [preact()],
  build: {
    outDir: `../../assets/${assetName}`,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: `${assetName}.js`,
        assetFileNames: "[name][extname]",
      },
    },
  },
});
