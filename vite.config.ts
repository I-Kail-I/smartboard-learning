import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// Version the warmed page cache per build. Without this, HTML cached by an old
// deployment keeps pointing at hashed assets that the new service worker has
// already removed, leaving the app broken when opened offline after an update.
const BUILD_ID = Date.now().toString(36);
const PAGES_CACHE = `kiddiemath-pages-${BUILD_ID}`;

export default defineConfig({
  define: {
    __PAGES_CACHE__: JSON.stringify(PAGES_CACHE),
  },
  plugins: [
    tailwindcss(),
    reactRouter(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false,
      outDir: "build/client",
      manifest: {
        name: "KiddieMath",
        short_name: "KiddieMath",
        description: "Belajar, bermain, dan meraih hadiah bersama KiddieMath.",
        lang: "id",
        start_url: "/",
        display: "standalone",
        background_color: "#c9efff",
        theme_color: "#c9efff",
      },
      workbox: {
        navigateFallback: undefined,
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: [
          "**/*.{js,css,html,svg,png,jpg,jpeg,webp,ico,woff2,mp3,ogg,wav,m4a}",
        ],
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: ({ request, sameOrigin }) =>
              request.method === "GET" &&
              sameOrigin &&
              (request.mode === "navigate" ||
                Boolean(request.headers.get("accept")?.includes("text/html"))),
            handler: "NetworkFirst",
            options: {
              cacheName: PAGES_CACHE,
              networkTimeoutSeconds: 3,
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\//,
            handler: "CacheFirst",
            options: {
              cacheName: "kiddiemath-fonts",
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    allowedHosts: [
      "latrine-quadrant-unsworn.ngrok-free.dev",
    ],
    port: 3000,
  },
});
