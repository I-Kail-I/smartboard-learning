import type { Config } from "@react-router/dev/config";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  // Ship the full route manifest with the initial document instead of fetching
  // `/__manifest` patches on navigation. Those fetches fail offline and block
  // client-side routing, so the whole app could not be used offline.
  routeDiscovery: { mode: "initial" },
} satisfies Config;
