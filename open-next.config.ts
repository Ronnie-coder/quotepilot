// OpenNext config for deploying QuotePilot to Cloudflare Workers.
// Pages are cached in the Worker's static assets (free, no R2 bucket needed).
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
});
