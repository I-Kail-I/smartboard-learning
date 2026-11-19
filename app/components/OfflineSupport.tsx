import { useEffect, useRef, useState } from "react";

const CACHE_READY_KEY = "kiddiemath:offline-ready";

// Every page in the app. They get downloaded after the first online visit so
// the whole app keeps working without a connection.
const PAGES = [
  "/",
  "/pelajaran",
  "/pelajaran/penjumlahan",
  "/pelajaran/mengenal-angka",
  "/pelajaran/pengurangan",
  "/pelajaran/perkalian",
  "/bermain",
  "/bermain/petualangan-angka",
  "/bermain/balon-berhitung",
];

const ASSET_PATTERN = /["'(](\/assets\/[^"')\s]+)["')]/g;
const FONT_PATTERN = /url\((['"]?)(https:\/\/fonts\.gstatic\.com\/[^'")]+)\1\)/g;

async function hasOfflineCache() {
  if (typeof caches === "undefined") return false;
  try {
    return Boolean(await caches.match("/"));
  } catch {
    return false;
  }
}

function shouldCache(rawUrl: string) {
  try {
    const url = new URL(rawUrl, window.location.origin);
    if (url.origin === window.location.origin) return true;
    return /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  } catch {
    return false;
  }
}

async function downloadEverything() {
  const queue: string[] = [];
  const seen = new Set<string>();

  const enqueue = (rawUrl: string) => {
    if (!shouldCache(rawUrl)) return;
    const url = new URL(rawUrl, window.location.origin);
    const key = url.pathname + url.search;
    if (seen.has(key)) return;
    seen.add(key);
    queue.push(key.startsWith("/") ? key : url.href);
  };

  // First grab each page as HTML (the service worker stores them).
  const pages: string[] = [];
  for (const page of PAGES) {
    try {
      const response = await fetch(page, { cache: "reload" });
      if (response.ok) pages.push(await response.text());
    } catch {
      return false; // Lost the connection halfway through.
    }
  }

  // Then collect the scripts, styles and images those pages use.
  for (const html of pages) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc
      .querySelectorAll("script[src], link[href], img[src]")
      .forEach((element) => {
        const src = element.getAttribute("src");
        const href = element.getAttribute("href");
        if (src) enqueue(src);
        if (href) enqueue(href);
      });
  }

  // Fetch the assets and pull their nested references (images, fonts).
  for (let index = 0; index < queue.length; index += 1) {
    const url = queue[index];
    try {
      const response = await fetch(url, { cache: "reload" });
      if (!response.ok) continue;

      const type = response.headers.get("content-type") ?? "";
      if (!/javascript|css/.test(type)) continue;

      const text = await response.text();
      for (const match of text.matchAll(ASSET_PATTERN)) enqueue(match[1]);
      for (const match of text.matchAll(FONT_PATTERN)) enqueue(match[2]);
    } catch {
      // A single missing asset shouldn't stop the rest from being cached.
    }
  }

  return true;
}

async function installOfflineContent() {
  // Dev mode keeps live-reload intact; test offline with a production build.
  if (!import.meta.env.PROD) return false;
  if (!("serviceWorker" in navigator) || !navigator.onLine) return false;

  try {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;

    // The warm-up requests only get cached once the worker controls the page.
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 3000);
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true },
        );
      });
    }

    const finished = await downloadEverything();
    if (finished) {
      localStorage.setItem(CACHE_READY_KEY, "1");
      return true;
    }
  } catch (error) {
    console.warn("Tidak dapat menyiapkan mode offline.", error);
  }

  return false;
}

export function OfflineSupport() {
  const [offline, setOffline] = useState(false);
  const [ready, setReady] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const installing = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const isAppReady = async () => {
      if (localStorage.getItem(CACHE_READY_KEY) === "1") return true;
      return hasOfflineCache();
    };

    const sync = async () => {
      const cached = await isAppReady();
      if (cancelled) return;
      setReady(cached);
      setOffline(!navigator.onLine);
    };

    const prepare = async () => {
      if (installing.current || !navigator.onLine) return;
      installing.current = true;
      const finished = await installOfflineContent();
      installing.current = false;
      if (finished && !cancelled) setReady(true);
      if (!cancelled) setOffline(!navigator.onLine);
    };

    const handleOffline = () => {
      setOffline(true);
      void sync();
    };
    const handleOnline = () => {
      setOffline(false);
      void prepare();
    };

    void sync();
    void prepare();

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      cancelled = true;
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const retry = async () => {
    setRetrying(true);
    const finished = await installOfflineContent();
    if (finished) {
      setReady(true);
      setOffline(false);
    }
    setRetrying(false);
  };

  if (!offline || ready) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      aria-describedby="offline-description"
      className="fixed inset-0 z-[9999] grid place-items-center bg-gradient-to-br from-[#d8f1ff] via-[#c9efff] to-[#d5ffe2] p-6 font-sans text-[#123d36]"
    >
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 text-center shadow-[0_16px_40px_#245d7a26]">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#ff8c35]/15 text-[#ff8c35]">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 3l18 18" />
            <path d="M8.5 16.5a5 5 0 0 1 0-9" />
            <path d="M15.5 7.5a5 5 0 0 1 2.6 8.9" />
            <path d="M5 12.5a8.5 8.5 0 0 1 2.2-3.8" />
            <path d="M12 4.5a8.5 8.5 0 0 1 7 11.4" />
            <circle cx="12" cy="20" r="0.6" fill="currentColor" />
          </svg>
        </div>
        <h1
          id="offline-title"
          className="m-0 text-[22px] font-extrabold text-[#ff8c35]"
        >
          Kamu sedang offline
        </h1>
        <p
          id="offline-description"
          className="mt-3 mb-6 text-[15px] leading-relaxed text-[#3d5f58]"
        >
          Kamu sedang offline, untuk pengguna pertama kali, anda membutuhkan
          internet.
        </p>
        <button
          type="button"
          onClick={retry}
          disabled={retrying || offline}
          className="rounded-full bg-[#5da2f6] px-6 py-3 text-[15px] font-bold text-white shadow-[0_6px_0_#3f7fd1] transition active:translate-y-[3px] active:shadow-[0_3px_0_#3f7fd1] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {offline
            ? "Menunggu koneksi..."
            : retrying
              ? "Menghubungkan..."
              : "Coba lagi"}
        </button>
      </div>
    </div>
  );
}
