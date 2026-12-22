import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
//
// `base` is the public path the app is served from. This is a GitHub *project*
// site, so it is "/sunriseacres/" (https://terwilld.github.io/sunriseacres/).
export default defineConfig({
  base: "/sunriseacres/",
  plugins: [react()],
});
