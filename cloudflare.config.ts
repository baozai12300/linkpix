import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./worker/index.js" with { type: "cf-worker" };

const customDomain = (process.env.CLOUDFLARE_CUSTOM_DOMAIN || "").trim();

export default defineConfig({
  worker: {
    name: "linkpix",
    entrypoint,
    compatibilityDate: "2026-12-22",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    ...(customDomain ? { domains: [customDomain] } : {}),
    assets: {
      runWorkerFirst: ["/api/*"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    env: {
      ASSETS: bindings.assets(),
      BROWSER: bindings.browser(),
      EBAY_CLIENT_ID: bindings.secret(),
      EBAY_CLIENT_SECRET: bindings.secret(),
      ETSY_API_KEY: bindings.secret(),
      ETSY_SHARED_SECRET: bindings.secret(),
    },
  },
});
