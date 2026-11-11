import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import shadowTurtle from "~/assets/Shadow.png";
import type {
  MathActivityConfig,
  MathActivityLevel,
} from "~/data/math-activities";

const POINTS_STORAGE_KEY = "kiddiemath:points";
const POINTS_PER_LEVEL = 100;

type GameMode = "adventure" | "balloons";

function readPoints(value: string | null) {
  if (value === null) return 0;
  if (!/^\d+$/.test(value)) {
    throw new Error("Data poin tidak valid di penyimpanan browser.");
  }

  const points = Number(value);
  if (!Number.isSafeInteger(points)) {
    throw new Error("Jumlah poin melebihi batas yang didukung.");
  }
  return points;
}

function readCompletedLevels(value: string | null, levelCount: number) {
  if (value === null) return [] as number[];

  let saved: unknown;
  try {
    saved = JSON.parse(value);
  } catch {
    throw new Error("Data level permainan tidak valid di penyimpanan browser.");
  }

  if (!Array.isArray(saved)) {
    throw new Error("Data level permainan tidak valid di penyimpanan browser.");
  }

  const levels = saved.filter(
    (level): level is number =>
      typeof level === "number" &&
      Number.isInteger(level) &&
      level >= 1 &&
      level <= levelCount,
  );
  if (levels.length !== saved.length) {
    throw new Error("Data level permainan tidak valid di penyimpanan browser.");
  }

  const completed = new Set(levels);
  const contiguous: number[] = [];
  for (let id = 1; completed.has(id); id += 1) {
    contiguous.push(id);
  }
  if (contiguous.length !== completed.size) {
    throw new Error("Urutan progres level permainan tidak valid.");
  }
  return contiguous;
}

function getAdventureNumbers(level: MathActivityLevel) {
  return level.tokens
    .filter((token) => token.kind === "number")
    .map((token) => Number(token.text));
}

function AdventureBrief({ level }: { level: MathActivityLevel }) {
  const [first, second] = getAdventureNumbers(level);
  const ingredients = ["mangga", "bintang", "kerang", "apel", "kelereng"];
  const ingredient = ingredients[(level.id - 1) % ingredients.length];

  return (
    <div className="w-full rounded-[28px] border-2 border-white bg-white/95 p-5 shadow-[0_6px_0_#075f4d12] sm:p-7">
      <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#ef8a31]">
        <span aria-hidden="true">🗺️</span>
        MISI {level.id}: BANTU SHADOW!
      </div>
      <p className="mt-3 text-base leading-relaxed font-bold text-[#286f5e] sm:text-lg">
        Shadow menemukan {first} {ingredient} di hutan. Lalu ia menemukan{" "}
        {second} lagi di dekat jembatan. Ada berapa {ingredient} sekarang?
      </p>
      <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl bg-[#eaf9ef] px-3 py-3 text-2xl font-black text-[#079d75] sm:text-3xl">
        <span>{first}</span>
        <span aria-hidden="true" className="text-[#ff963c]">+</span>
        <span>{second}</span>
        <span aria-hidden="true" className="text-[#9cdec0]">= ?</span>
      </div>
    </div>
  );
}

export function GameActivity({
  activity,
  mode,
}: {
  activity: MathActivityConfig;
  mode: GameMode;
}) {
  const progressStorageKey = `kiddiemath:game:${activity.id}:completed-levels`;
  const [points, setPoints] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const completedRef = useRef<number[]>([]);
  const [activeLevelId, setActiveLevelId] = useState<number | null>(null);
  const [answerStatus, setAnswerStatus] = useState<
    "ready" | "incorrect" | "completed"
  >("ready");
  const [showHint, setShowHint] = useState(false);
  const [balloonStep, setBalloonStep] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const levelCount = activity.levels.length;
  const activeLevel = activity.levels.find(
    (level) => level.id === activeLevelId,
  );
  const completed = completedLevels.length === levelCount;

  useEffect(() => {
    try {
      const savedPoints = window.localStorage.getItem(POINTS_STORAGE_KEY);
      const loadedPoints = readPoints(savedPoints);
      const savedLevels = window.localStorage.getItem(progressStorageKey);
      const loadedLevels = readCompletedLevels(savedLevels, levelCount);
      if (savedPoints === null) {
        window.localStorage.setItem(POINTS_STORAGE_KEY, String(loadedPoints));
      }
      if (savedLevels === null) {
        window.localStorage.setItem(progressStorageKey, JSON.stringify([]));
      }

      setPoints(loadedPoints);
      setCompletedLevels(loadedLevels);
      completedRef.current = loadedLevels;
      setActiveLevelId(
        loadedLevels.length < levelCount ? loadedLevels.length + 1 : null,
      );
    } catch (error) {
      setStorageError(
        error instanceof Error
          ? error.message
          : "Progres permainan tidak dapat dibaca.",
      );
    } finally {
      setLoaded(true);
    }
  }, [levelCount, progressStorageKey]);

  function completeLevel() {
    if (!activeLevel || storageError) return;
    if (completedRef.current.includes(activeLevel.id)) {
      setAnswerStatus("completed");
      return;
    }

    let previousProgress: string | null = null;
    let progressSaved = false;
    try {
      previousProgress = window.localStorage.getItem(progressStorageKey);
      const latestCompleted = readCompletedLevels(previousProgress, levelCount);
      if (latestCompleted.includes(activeLevel.id)) {
        completedRef.current = latestCompleted;
        setCompletedLevels(latestCompleted);
        setPoints(readPoints(window.localStorage.getItem(POINTS_STORAGE_KEY)));
        setAnswerStatus("completed");
        return;
      }

      const nextPoints =
        readPoints(window.localStorage.getItem(POINTS_STORAGE_KEY)) +
        POINTS_PER_LEVEL;
      if (!Number.isSafeInteger(nextPoints)) {
        throw new Error("Jumlah poin melebihi batas yang didukung.");
      }
      const nextCompleted = [...latestCompleted, activeLevel.id];
      window.localStorage.setItem(
        progressStorageKey,
        JSON.stringify(nextCompleted),
      );
      progressSaved = true;
      window.localStorage.setItem(POINTS_STORAGE_KEY, String(nextPoints));

      completedRef.current = nextCompleted;
      setCompletedLevels(nextCompleted);
      setPoints(nextPoints);
      setAnswerStatus("completed");
    } catch (error) {
      if (progressSaved) {
        try {
          if (previousProgress === null) {
            window.localStorage.removeItem(progressStorageKey);
          } else {
            window.localStorage.setItem(progressStorageKey, previousProgress);
          }
        } catch {
          setStorageError(
            "Poin gagal disimpan dan progres tidak dapat dipulihkan. Muat ulang halaman sebelum melanjutkan.",
          );
          return;
        }
      }
      setStorageError(
        error instanceof Error
          ? error.message
          : "Poin tidak dapat disimpan di penyimpanan browser.",
      );
    }
  }

  function answerQuestion(answer: number) {
    if (!activeLevel || answerStatus === "completed" || storageError) return;
    if (answer !== activeLevel.answer) {
      setAnswerStatus("incorrect");
      return;
    }
    completeLevel();
  }

  function popBalloon(number: number) {
    if (!activeLevel || answerStatus === "completed" || storageError) return;
    const ascendingNumbers = [...activeLevel.choices].sort((a, b) => a - b);
    if (number !== ascendingNumbers[balloonStep]) {
      setBalloonStep(0);
      setAnswerStatus("incorrect");
      return;
    }
    const nextStep = balloonStep + 1;
    setBalloonStep(nextStep);
    setAnswerStatus("ready");
    if (nextStep === ascendingNumbers.length) completeLevel();
  }

  function continueGame() {
    if (!activeLevel) return;
    const nextLevelId = activeLevel.id + 1;
    setActiveLevelId(nextLevelId <= levelCount ? nextLevelId : null);
    setAnswerStatus("ready");
    setShowHint(false);
    setBalloonStep(0);
  }

  const adventureNumbers = activeLevel
    ? getAdventureNumbers(activeLevel)
    : [];
  const balloonOrder = activeLevel
    ? [...activeLevel.choices].sort((a, b) => a - b)
    : [];
  const displayedBalloons = activeLevel
    ? [...activeLevel.choices.slice(1), activeLevel.choices[0]]
    : [];

  const background =
    mode === "adventure"
      ? "bg-linear-to-b from-[#b9e5fb] via-[#dff7ff] to-[#a5edb7]"
      : "bg-linear-to-b from-[#c9f4ff] via-[#e5faff] to-[#e9d8ff]";
  const accent = mode === "adventure" ? "#ff8c35" : "#a77bf6";

  return (
    <main
      className={`relative isolate h-dvh min-h-[560px] w-full overflow-hidden ${background} font-sans text-[#075f4d] antialiased`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[16%] ${
          mode === "adventure"
            ? "rounded-t-[50%] bg-[#72df86]"
            : "rounded-t-[45%] bg-[#b7edda]"
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute -right-[6%] -top-[11%] aspect-square w-[25%] rounded-full bg-[#ffe446]/80 max-sm:w-[40%]"
      />

      <header className="absolute inset-x-[7%] top-[4%] z-10 flex items-center justify-between gap-3 sm:inset-x-[12%] sm:top-[6%]">
        <Link
          to="/bermain"
          aria-label="Kembali ke pilihan permainan"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#ff8738] shadow-md transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738]"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M19 12H5m0 0 6 6m-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </Link>
        <div
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/80 shadow-inner sm:mx-[8%]"
          role="progressbar"
          aria-label={`Progres ${activity.title}`}
          aria-valuemin={0}
          aria-valuemax={levelCount}
          aria-valuenow={completedLevels.length}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-300 ${
              mode === "adventure" ? "bg-[#20bd7a]" : "bg-[#a77bf6]"
            }`}
            style={{ width: `${(completedLevels.length / levelCount) * 100}%` }}
          />
        </div>
        <div className="shrink-0 rounded-full bg-white/90 px-3 py-2 text-xs font-bold shadow-sm sm:text-sm">
          <span className="mr-1 text-[#ffdb35]" aria-hidden="true">
            ★
          </span>
          {points.toLocaleString("en-US")}
        </div>
      </header>

      <section className="absolute inset-x-[6%] top-[17%] z-10 mx-auto flex max-h-[78dvh] max-w-[560px] flex-col items-center overflow-y-auto overscroll-contain pb-4 sm:top-[18%]">
        <p className="text-xs font-bold text-[#47796e] sm:text-sm">
          {mode === "adventure" ? "Ayo bertualang!" : "Siap-siap berhitung!"}
        </p>
        <h1 className="mt-1 text-center text-[clamp(25px,6vw,36px)] leading-tight font-extrabold text-[#5ca2f7]">
          {activity.title}
        </h1>
        {!loaded ? (
          <p className="mt-12 font-bold">Memuat progres...</p>
        ) : storageError ? (
          <div
            className="mt-8 rounded-2xl bg-white p-5 text-center text-sm font-semibold text-[#9a3e3e] shadow-md"
            role="alert"
          >
            {storageError}
          </div>
        ) : activeLevel ? (
          <>
            <div className="mt-5 w-full rounded-full bg-white/80 px-4 py-2 text-center text-xs font-extrabold text-[#47796e] shadow-sm sm:mt-6 sm:text-sm">
              LEVEL {activeLevel.id} DARI {levelCount}
            </div>
            {mode === "adventure" ? (
              <>
                <div className="mt-5 flex w-full items-center justify-between rounded-2xl border-2 border-dashed border-[#88d7a4] bg-[#f1fff4]/80 px-4 py-2 sm:mt-6">
                  <span className="text-xs font-extrabold text-[#28745e] sm:text-sm">
                    JALAN KE JEMBATAN
                  </span>
                  <span className="text-xs font-bold text-[#558577]">
                    Pos {activeLevel.id} / {levelCount}
                  </span>
                </div>
                <div className="mt-4 w-full">
                  <AdventureBrief level={activeLevel} />
                </div>
                <div className="mt-4 flex w-full items-center justify-between gap-2">
                  {activeLevel.choices.map((choice, index) => (
                    <button
                      aria-label={`Pilih jalan dengan jawaban ${choice}`}
                      className={`min-h-[82px] flex-1 rounded-[23px_23px_18px_18px] border-b-[7px] border-[#00000018] px-2 text-center shadow-md transition hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:hover:translate-y-0 sm:min-h-[100px] ${
                        ["bg-[#43d985]", "bg-[#ff963c]", "bg-[#b96df0]"][
                          index % 3
                        ]
                      } ${answerStatus === "completed" && choice === activeLevel.answer ? "ring-4 ring-white ring-offset-2 ring-offset-[#47d88a]" : ""} ${answerStatus === "incorrect" ? "animate-pulse" : ""}`}
                      key={choice}
                      type="button"
                      disabled={answerStatus === "completed"}
                      onClick={() => answerQuestion(choice)}
                    >
                      <span className="block text-[10px] font-extrabold text-white/85 sm:text-xs">
                        JALAN {String.fromCharCode(65 + index)}
                      </span>
                      <span className="mt-1 block text-3xl font-black text-white sm:text-4xl">
                        {choice}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  aria-expanded={showHint}
                  className="mt-4 rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold text-[#28745e] shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28745e]"
                  type="button"
                  onClick={() => setShowHint((visible) => !visible)}
                >
                  {showHint ? "Tutup petunjuk" : "Minta petunjuk Shadow 💡"}
                </button>
                {showHint && (
                  <p className="mt-2 max-w-md rounded-2xl bg-[#fff7d6] px-4 py-3 text-center text-xs leading-relaxed font-bold text-[#80601e] sm:text-sm">
                    Penjumlahan berarti menggabungkan. Mulai dari{" "}
                    {adventureNumbers[0]}, lalu hitung maju{" "}
                    {adventureNumbers[1]} langkah. Angka terakhir adalah jumlah
                    semuanya!
                  </p>
                )}
                <p aria-live="polite" className="mt-3 text-center text-sm font-bold text-[#47796e]">
                  {answerStatus === "incorrect"
                    ? "Ups, jalan ini belum pas. Coba hitung bareng Shadow!"
                    : answerStatus === "completed"
                      ? `Betul! ${adventureNumbers[0]} + ${adventureNumbers[1]} = ${activeLevel.answer}. Jembatannya terbuka!`
                      : "Pilih salah satu jalan untuk membantu Shadow menyeberang."}
                </p>
              </>
            ) : (
              <>
                <div className="mt-5 w-full rounded-[28px] border-2 border-white bg-white/95 px-5 py-5 text-center shadow-[0_6px_0_#075f4d12] sm:mt-6 sm:px-8 sm:py-6">
                  <p className="text-base leading-relaxed font-extrabold text-[#68309a] sm:text-lg">
                    Pecahkan balon dari angka paling kecil sampai paling besar!
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#6b7b91] sm:text-sm">
                    Sentuh balon yang tepat. Kalau keliru, kita coba urutkan
                    lagi!
                  </p>
                </div>
                <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-extrabold text-[#68309a] shadow-sm sm:mt-6 sm:gap-3 sm:text-sm">
                  <span>BALON KE</span>
                  {balloonOrder.map((number, index) => (
                    <span
                      aria-label={`Urutan ${index + 1}${
                        index < balloonStep ? ", sudah dipecahkan" : ""
                      }`}
                      className={`grid h-7 w-7 place-items-center rounded-full text-xs ${
                        index < balloonStep
                          ? "bg-[#4fcf83] text-white"
                          : index === balloonStep
                            ? "bg-[#a77bf6] text-white"
                            : "bg-[#eee6fb] text-[#9272b7]"
                      }`}
                      key={`${number}-${index}`}
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
                <div className="mt-5 grid w-full grid-cols-3 items-center gap-3 sm:mt-7 sm:gap-6">
                  {displayedBalloons.map((number, index) => {
                    const popped =
                      answerStatus === "completed" ||
                      (answerStatus !== "incorrect" &&
                        balloonOrder.indexOf(number) < balloonStep);
                    const colors = [
                      "bg-[#f64c68] shadow-[#c93b56] after:border-t-[#f64c68]",
                      "bg-[#ffc735] shadow-[#d99a1e] after:border-t-[#ffc735]",
                      "bg-[#4fcf83] shadow-[#319b5c] after:border-t-[#4fcf83]",
                    ];
                    return (
                      <button
                        aria-label={
                          popped
                            ? `Balon angka ${number} sudah pecah`
                            : `Pecahkan balon angka ${number}`
                        }
                        className={`relative mx-auto grid aspect-[.82] w-full max-w-[116px] place-items-center rounded-[50%_50%_46%_46%] text-3xl font-black text-white shadow-[0_7px_0] transition duration-200 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-default sm:text-4xl ${
                          colors[index % colors.length]
                        } after:absolute after:-bottom-3 after:left-1/2 after:-translate-x-1/2 after:border-x-[9px] after:border-t-[13px] after:border-x-transparent ${
                          popped
                            ? "scale-75 opacity-20"
                            : answerStatus === "incorrect"
                              ? "animate-pulse"
                              : "animate-bounce"
                        }`}
                        key={number}
                        type="button"
                        disabled={popped}
                        onClick={() => popBalloon(number)}
                      >
                        {popped ? "✨" : number}
                      </button>
                    );
                  })}
                </div>
                <p
                  aria-live="polite"
                  className="mt-5 min-h-6 text-center text-sm font-bold text-[#68309a]"
                >
                  {answerStatus === "incorrect"
                    ? "Ups! Cari balon bernomor paling kecil dulu, yuk."
                    : answerStatus === "completed"
                      ? `Yeay! Urutan naik yang benar: ${balloonOrder.join(" → ")}. Semua balon pecah!`
                      : `Balon ke-${Math.min(
                          balloonStep + 1,
                          balloonOrder.length,
                        )}: cari angka paling kecil yang belum dipecahkan!`}
                </p>
              </>
            )}
            {answerStatus === "completed" ? (
              <button
                className="mt-4 max-w-full rounded-full px-5 py-2.5 text-xs leading-tight font-extrabold text-white shadow-[0_4px_0_#0000001c] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-6 sm:px-8 sm:py-3 sm:text-sm"
                style={{ backgroundColor: accent }}
                type="button"
                onClick={continueGame}
              >
                {activeLevel.id === levelCount
                  ? "Selesaikan permainan"
                  : "Lanjut ke level berikutnya"}
              </button>
            ) : null}
          </>
        ) : completed ? (
          <div className="mt-10 flex w-full flex-col items-center rounded-[28px] bg-white p-7 text-center shadow-lg sm:p-10">
            <span className="text-6xl" aria-hidden="true">
              {mode === "adventure" ? "🏆" : "🎈"}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#20a978]">
              Hebat! Semua level selesai!
            </h2>
            <p className="mt-2 text-sm text-[#47796e]">
              Kamu sudah menyelesaikan {levelCount} level dan mengumpulkan{" "}
              {levelCount * POINTS_PER_LEVEL} poin.
            </p>
            <Link
              className="mt-6 rounded-full px-7 py-3 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f4d]"
              style={{ backgroundColor: accent }}
              to="/bermain"
            >
              Kembali ke menu bermain
            </Link>
          </div>
        ) : null}
      </section>

      <div className="absolute bottom-[2%] left-[5%] z-10 flex items-end gap-2 sm:bottom-[3%] sm:left-[10%] sm:gap-3">
        <img
          className="w-[clamp(58px,10vw,90px)] object-contain"
          src={shadowTurtle}
          alt="Shadow si kura-kura"
        />
        <div className="relative mb-5 rounded-xl bg-white px-3 py-2 text-[10px] font-semibold text-[#087e62] shadow-md sm:mb-8 sm:px-4 sm:py-3 sm:text-xs">
          {answerStatus === "incorrect"
            ? "Coba lagi, kamu pasti bisa!"
            : answerStatus === "completed"
              ? "Yay! Kamu hebat! 🌟"
              : "Ayo pilih jawabanmu!"}
          <span className="absolute -bottom-2 left-2 h-0 w-0 border-x-[8px] border-t-[9px] border-x-transparent border-t-white" />
        </div>
      </div>
    </main>
  );
}
