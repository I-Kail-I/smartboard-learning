import { Link, useLocation } from "react-router";
import { ArrowLeft, BookOpen, Star } from "lucide-react";
import { LessonVideoPlayer } from "~/components/LessonVideoPlayer";
import type { MathActivityConfig } from "~/data/math-activities";
import { useProgress, useProgressHydrated } from "~/stores/progress";

export function LessonVideo({ activity }: { activity: MathActivityConfig }) {
  const location = useLocation();
  const points = useProgress((state) => state.points);
  const hydrated = useProgressHydrated();

  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-linear-to-br from-[#e7f6ff] via-[#fafffc] to-[#e2ffed] font-sans text-[#075f4d] antialiased max-sm:from-[#c7edff] max-sm:via-[#c7edff] max-sm:to-[#c7edff]">
      <div className="absolute inset-x-0 bottom-0 h-[12%] bg-[#72d8c526]" />
      <div className="absolute inset-x-0 bottom-0 h-[5.5%] rounded-t-full bg-[#39db7a]" />

      <header className="absolute inset-x-[20%] top-[7%] z-10 flex items-center justify-between gap-3 max-sm:inset-x-[5%] max-sm:top-[4%]">
        <Link
          to="/pelajaran"
          aria-label="Kembali ke daftar pelajaran"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-white text-[#ff8738] shadow-[0_4px_8px_#17445a20] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738] max-sm:h-9 max-sm:w-9"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>

        <p className="m-0 min-w-0 truncate text-sm font-extrabold text-[#347968] max-sm:text-xs">
          Video {activity.title}
        </p>

        <div
          aria-label={`${points} poin`}
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-xs font-bold shadow-sm max-sm:px-2 max-sm:py-1.5 max-sm:text-[10px]"
        >
          <Star
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-[#ffc735]"
            fill="currentColor"
          />
          <span>{hydrated ? points.toLocaleString("id-ID") : "—"}</span>
        </div>
      </header>

      <div
        aria-hidden="true"
        className="absolute -right-[4%] -top-[10%] aspect-square w-[16%] rounded-full bg-[#ffe446]/80 max-sm:-right-[10%] max-sm:-top-[5%] max-sm:w-[30%]"
      />

      <section className="absolute inset-x-0 top-[20%] mx-auto flex w-[min(92%,42vw,540px)] flex-col items-center max-sm:top-[18%] max-sm:w-[92%]">
        <h1 className="mb-4 text-center text-[clamp(24px,3.5vw,38px)] leading-tight font-extrabold text-[#079d75] max-sm:mb-3">
          Video {activity.title}
        </h1>

        <LessonVideoPlayer title={activity.title} notAvailable />

        <p className="mt-5 max-w-[42ch] text-center text-sm leading-relaxed font-semibold text-[#347968] max-sm:mt-4 max-sm:text-xs">
          Video pembelajaran ini belum tersedia. Sementara itu, kamu bisa
          berlatih dengan latihan soal.
        </p>

        <Link
          to={location.pathname}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5da2f6] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#3f7fd1] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7fd1] max-sm:mt-5 max-sm:px-5 max-sm:py-2.5 max-sm:text-xs"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Mulai latihan soal
        </Link>
      </section>
    </main>
  );
}
