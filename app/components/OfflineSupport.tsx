import { useEffect, useRef, useState } from "react";

// Every page in the app. The generated service worker caches build assets and
// handles fetch strategies; warming these routes makes the app usable offline.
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

async function hasOfflineCache() {
  if (typeof caches === "undefined") return false;
  try {
    const cached = await Promise.all(PAGES.map((page) => caches.match(page)));
    return cached.every(Boolean);
  } catch {
    return false;
  }
}

async function warmOfflineContent() {
  if (!import.meta.env.PROD) return false;
  if (!("serviceWorker" in navigator) || !navigator.onLine) return false;

  try {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;

    // Everything is already stored; no need to re-download it on every visit.
    if (await hasOfflineCache()) return true;

    // Warm-up requests only get cached once the worker controls the page.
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

    for (const page of PAGES) {
      try {
        await fetch(page, {
          cache: "reload",
          headers: { accept: "text/html" },
        });
      } catch {
        return false; // Lost the connection halfway through.
      }
    }

    return true;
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
    const sync = async () => {
      const cached = await hasOfflineCache();
      if (cancelled) return;
      setReady(cached);
      setOffline(!navigator.onLine);
    };

    const prepare = async () => {
      if (installing.current || !navigator.onLine) return;
      installing.current = true;
      const finished = await warmOfflineContent();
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
    const finished = await warmOfflineContent();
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
