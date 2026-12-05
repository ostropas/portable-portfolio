import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pavel-ostroukhov.eu",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
