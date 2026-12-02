import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  Clapperboard,
  Star,
} from "lucide-react";
import { clsx } from "clsx";
import shadowTurtle from "~/assets/Shadow.png";
import {
  useProgress,
  useProgressHydrated,
  useStorageError,
} from "~/stores/progress";

export function meta() {
  return [
    { title: "Pilih Pelajaran | KiddieMath" },
    {
      name: "description",
      content: "Pilih pelajaran matematika yang ingin kamu pelajari.",
    },
  ];
}

const lessons = [
  {
    id: "mengenal-angka",
    title: "Mengenal Angka",
    count: "12 materi",
    symbol: "123",
    color: "bg-[#7eb4fa]",
    accent: "text-[#5da2f6]",
    badge: "bg-[#5c98e2]",
    to: "/pelajaran/mengenal-angka",
  },
  {
    id: "penjumlahan",
    title: "Penjumlahan",
    count: "10 materi",
    symbol: "+",
    color: "bg-[#61df91]",
    accent: "text-[#36d77a]",
    badge: "bg-[#45be74]",
    to: "/pelajaran/penjumlahan",
  },
  {
    id: "pengurangan",
    title: "Pengurangan",
    count: "8 materi",
    symbol: "−",
    color: "bg-[#c58af5]",
    accent: "text-[#b66af1]",
    badge: "bg-[#a66cda]",
    to: "/pelajaran/pengurangan",
  },
  {
    id: "perkalian",
    title: "Perkalian",
    count: "15 materi",
    symbol: "×",
    color: "bg-[#f27cba]",
    accent: "text-[#ed67b3]",
    badge: "bg-[#d65d9c]",
    to: "/pelajaran/perkalian",
  },
];

type Lesson = (typeof lessons)[number];

function MenuOption({
  to,
  icon,
  title,
  description,
  color,
  onSelect,
}: {
  to: string;
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  onSelect: () => void;
}) {
  return (
    <Link
      to={to}
      role="menuitem"
      onClick={onSelect}
      className="group flex min-h-14 items-center gap-3 rounded-2xl px-3 py-2 text-left no-underline transition-colors hover:bg-[#eef7ff] focus-visible:bg-[#eef7ff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#075f4d] max-sm:min-h-[60px]"
    >
      <span
        className={clsx(
          "grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white",
          color,
        )}
      >
        {icon}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[15px] leading-tight font-extrabold">
          {title}
        </span>
        <span className="text-[11px] leading-tight font-semibold text-[#5c8f83]">
          {description}
        </span>
      </span>
    </Link>
  );
}

function LessonCard({
  lesson,
  open,
  onToggle,
  onClose,
  triggerRef,
}: {
  lesson: Lesson;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  triggerRef: (node: HTMLButtonElement | null) => void;
}) {
  const { id, title, count, symbol, color, accent, badge, to } = lesson;
  const menuId = `lesson-menu-${id}`;

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        className={clsx(
          "flex w-full min-h-[clamp(92px,18vh,124px)] cursor-pointer items-center gap-4 rounded-[clamp(20px,2.5vw,28px)] border-[4px] border-white/25 px-[clamp(14px,1.8vw,22px)] text-left text-white no-underline shadow-[0_6px_0_#0000001a] transition hover:-translate-y-1 hover:shadow-[0_9px_0_#00000018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f4d] max-sm:min-h-[clamp(72px,13vh,92px)] max-sm:gap-2 max-sm:rounded-[22px] max-sm:border-[3px] max-sm:px-[clamp(8px,4vw,16px)]",
          color,
          open && "-translate-y-1 shadow-[0_9px_0_#00000018]",
        )}
      >
        <span className="grid h-[clamp(58px,9vw,82px)] w-[clamp(58px,9vw,82px)] shrink-0 place-items-center rounded-[clamp(14px,1.6vw,20px)] bg-white text-center max-sm:h-[clamp(42px,12vw,56px)] max-sm:w-[clamp(42px,12vw,56px)] max-sm:rounded-[13px]">
          <span
            className={`text-[clamp(20px,2vw,26px)] leading-none font-extrabold max-sm:text-[clamp(18px,5vw,20px)] ${accent}`}
          >
            {symbol}
          </span>
        </span>
        <span className="flex min-w-0 flex-col items-start gap-2">
          <span className="text-[clamp(15px,1.7vw,20px)] leading-tight font-bold max-sm:text-[clamp(11px,3.4vw,14px)]">
            {title === "Mengenal Angka" ? (
              <>
                Mengenal
                <br />
                Angka
              </>
            ) : (
              title
            )}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-[8px] leading-none font-extrabold tracking-[0.08em] uppercase max-sm:px-2.5 ${badge}`}
          >
            {count}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={clsx(
            "ml-auto h-5 w-5 shrink-0 opacity-80 transition-transform duration-200 motion-reduce:transition-none max-sm:h-4 max-sm:w-4",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        id={menuId}
        role="menu"
        aria-label={`Cara belajar ${title}`}
        aria-hidden={!open}
        inert={!open}
        className={clsx(
          "absolute left-0 right-0 top-[calc(100%+10px)] z-40 origin-top rounded-[22px] bg-white p-2 text-[#075f4d] shadow-[0_16px_36px_#17445a33] transition duration-200 ease-out motion-reduce:transition-none max-sm:fixed max-sm:inset-x-[9.5%] max-sm:top-auto max-sm:bottom-[6%] max-sm:origin-bottom max-sm:rounded-[26px] max-sm:p-2.5",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1.5 scale-95 opacity-0 max-sm:translate-y-3",
        )}
      >
        <MenuOption
          to={to}
          icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
          title="Materi"
          description="Latihan soal"
          color={color}
          onSelect={onClose}
        />

        <div className="mx-3 my-1 h-px bg-[#e3efea]" aria-hidden="true" />

        <MenuOption
          to={`${to}?mode=video`}
          icon={<Clapperboard className="h-5 w-5" aria-hidden="true" />}
          title="Video"
          description="Latihan soal dengan video"
          color={color}
          onSelect={onClose}
        />
      </div>
    </div>
  );
}

export default function Pelajaran() {
  const points = useProgress((state) => state.points);
  const hydrated = useProgressHydrated();
  const storageError = useStorageError();
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!openLesson) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenLesson(null);
      triggers.current[openLesson]?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openLesson]);

  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-linear-to-r from-[#e7f6ff] via-[#fbfffd] to-[#e2ffed] font-sans text-[#075f4d] antialiased max-sm:from-[#c7edff] max-sm:via-[#c7edff] max-sm:to-[#c7edff]">
      <div className="absolute inset-x-0 bottom-0 h-[9%] bg-[#72d8c526]" />
      <div className="absolute inset-x-0 bottom-0 h-[4.5%] rounded-t-full bg-[#39db7a]" />

      <div
        aria-hidden="true"
        className="absolute -right-[3%] -top-[8%] aspect-square w-[15%] rounded-full bg-[#ffe446] shadow-[0_0_0_5px_#ffe44677] max-sm:-right-[9%] max-sm:-top-[5%] max-sm:w-[31%] max-sm:shadow-[0_0_0_4px_#ffe44677]"
      />

      <header className="absolute inset-x-[5.2%] top-[5.2%] z-10 flex items-start justify-between max-sm:inset-x-[9%] max-sm:top-[5.5%]">
        <div className="flex items-start gap-3 max-sm:gap-2">
          <Link
            to="/"
            aria-label="Kembali ke halaman utama"
            className="grid h-[clamp(38px,5.5vh,52px)] w-[clamp(38px,5.5vh,52px)] shrink-0 place-items-center rounded-[13px] bg-white text-[#ff8738] shadow-[0_5px_10px_#17445a20] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738] max-sm:h-[34px] max-sm:w-[34px] max-sm:rounded-[10px]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div className="max-sm:hidden">
            <h1 className="m-0 text-[clamp(23px,2.4vw,32px)] leading-none font-extrabold tracking-[-0.03em] text-white [text-shadow:1px_1px_0_#00a77f,-1px_-1px_0_#00a77f,1px_-1px_0_#00a77f,-1px_1px_0_#00a77f,0_3px_4px_#16634b30]">
              Pilih Pelajaran
            </h1>
            <p className="mt-1 text-[clamp(10px,1vw,12px)] font-semibold">
              Ayo pilih yang ingin kamu pelajari!
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-[clamp(11px,1.1vw,14px)] font-bold shadow-sm max-sm:gap-1 max-sm:px-2 max-sm:py-1.5 max-sm:text-[10px]">
            <Star
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#ffc735]"
              fill="currentColor"
            />
            <span>
              {hydrated ? points.toLocaleString("id-ID") : "—"} Poin
            </span>
          </div>
          {storageError && (
            <p className="m-0 max-w-48 rounded-lg bg-white/90 px-2 py-1 text-right text-[10px] font-medium text-red-700 shadow-sm" role="alert">
              {storageError}
            </p>
          )}
        </div>
      </header>

      <div className="absolute left-[9%] top-[14%] hidden max-sm:block">
        <h1 className="m-0 text-[clamp(22px,6vw,29px)] leading-[0.95] font-extrabold text-white [text-shadow:1px_1px_0_#00a77f,-1px_-1px_0_#00a77f,1px_-1px_0_#00a77f,-1px_1px_0_#00a77f]">
          Pilih
          <br />
          Pelajaran
        </h1>
        <p className="mt-1 max-w-[190px] text-[10px] leading-relaxed font-semibold">
          Ayo pilih yang ingin kamu pelajari!
        </p>
      </div>

      <section
        aria-label="Daftar pelajaran"
        className="absolute left-1/2 top-[17%] z-30 grid w-[54%] max-w-[780px] -translate-x-1/2 grid-cols-2 gap-[clamp(14px,2vh,22px)] max-sm:inset-x-[9.5%] max-sm:top-[29%] max-sm:w-auto max-sm:translate-none max-sm:grid-cols-1 max-sm:gap-[clamp(10px,1.8vh,14px)]"
      >
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            open={openLesson === lesson.id}
            onToggle={() =>
              setOpenLesson((current) =>
                current === lesson.id ? null : lesson.id,
              )
            }
            onClose={() => setOpenLesson(null)}
            triggerRef={(node) => {
              triggers.current[lesson.id] = node;
            }}
          />
        ))}
      </section>

      <div
        aria-hidden="true"
        onClick={() => setOpenLesson(null)}
        className={clsx(
          "fixed inset-0 z-20 bg-transparent transition-opacity duration-200 max-sm:bg-[#083f34]/30 max-sm:backdrop-blur-[2px]",
          openLesson ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <div className="absolute bottom-[8%] left-[16%] text-[#50b99a] max-sm:bottom-[1.5%] max-sm:left-[70%]">
        <svg className="h-8 w-8 max-sm:h-5 max-sm:w-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 28V15m0 3C8 18 5 13 5 8c6 0 11 2 11 10Zm0-4c0-7 4-11 11-11 0 7-4 11-11 11Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-[1.3%] left-[68%] h-10 w-10 overflow-hidden rounded-t-full bg-white/20 max-sm:hidden">
        <img className="mt-1 w-full" src={shadowTurtle} alt="" />
      </div>
      <div aria-hidden="true" className="absolute bottom-[10%] left-[76%] flex gap-2 max-sm:hidden">
        <span className="h-2 w-2 rounded-full bg-white" />
        <span className="h-2 w-2 rounded-full bg-white/50" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
      </div>
    </main>
  );
}
