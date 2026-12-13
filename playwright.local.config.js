import { defineConfig } from "@playwright/test";
import baseConfig from "./playwright.config.js";

const port = 3392;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig(baseConfig, {
  use: { baseURL },
  webServer: {
    command: `npm exec --yes --package=serverest@3.8.0 -- serverest --porta ${port} --nodoc`,
    url: `${baseURL}/usuarios`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
