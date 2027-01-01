// Výsledky Form Factory Hybrid Games na Netlify: obal nad společným jádrem (lib/results-core.mjs), data v Netlify Blobs.
import { getStore } from "@netlify/blobs";
import { handleResults } from "../../lib/results-core.mjs";

export default async (req) => {
  const store = getStore({ name: "hybrid-games", consistency: "strong" });
  return handleResults(req, {
    get: (k) => store.get(k, { type: "json" }),
    set: (k, v) => store.setJSON(k, v),
    pin: (globalThis.Netlify?.env?.get("RESULTS_PIN")) || process.env.RESULTS_PIN,
  });
};

export const config = { path: "/api/results" };
