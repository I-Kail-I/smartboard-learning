import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { ButtonClickSound } from "./components/ButtonClickSound";
import { OfflineSupport } from "./components/OfflineSupport";
import {
  hydrateProgress,
  subscribeToProgressStorage,
} from "./stores/progress";

export const links: Route.LinksFunction = () => [
  ...(import.meta.env.PROD
    ? [{ rel: "manifest" as const, href: "/manifest.webmanifest" }]
    : []),
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => {
    hydrateProgress();
    return subscribeToProgressStorage();
  }, []);

  return (
    <>
      <ButtonClickSound />
      <OfflineSupport />
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Ups!";
  let details = "Terjadi kesalahan yang tidak terduga.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "Halaman yang kamu cari tidak ditemukan."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-[#b9e5fb] p-6 font-sans text-[#075f4d] antialiased">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 text-center shadow-[0_16px_40px_#245d7a26]">
        <h1 className="m-0 text-3xl font-extrabold text-[#ff8c35]">
          {message}
        </h1>
        <p className="mt-3 text-sm font-semibold text-[#3d5f58]">{details}</p>
        <Link
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-full bg-[#5da2f6] px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_0_#3f7fd1] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7fd1]"
          to="/"
        >
          Kembali ke halaman utama
        </Link>
        {stack && (
          <pre className="mt-6 w-full overflow-x-auto rounded-xl bg-[#f3f8f6] p-4 text-left text-xs text-[#3d5f58]">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
