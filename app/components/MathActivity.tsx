import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import shadowTurtle from "~/assets/Shadow.png";
import type {
  MathActivityConfig,
  MathActivityLevel,
  MathTokenKind,
} from "~/data/math-activities";

const POINTS_STORAGE_KEY = "kiddiemath:points";
const POINTS_PER_LEVEL = 100;

type AnswerStatus = "ready" | "incorrect" | "completed";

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
    throw new Error("Data level tidak valid di penyimpanan browser.");
  }

  if (!Array.isArray(saved)) {
    throw new Error("Data level tidak valid di penyimpanan browser.");
  }

  const savedLevels = saved.filter(
    (level): level is number =>
      typeof level === "number" &&
      Number.isInteger(level) &&
      level >= 1 &&
      level <= levelCount,
  );
  if (savedLevels.length !== saved.length) {
    throw new Error("Data level tidak valid di penyimpanan browser.");
  }

  const completed = new Set(savedLevels);
  const contiguous: number[] = [];
  for (let id = 1; completed.has(id); id += 1) {
    contiguous.push(id);
  }
  return contiguous;
}

function getTokenClass(
  kind: MathTokenKind,
  hasAnswer = false,
  isIncorrect = false,
) {
  switch (kind) {
    case "number":
      return "shrink-0 text-[clamp(32px,5vw,44px)] leading-none font-extrabold text-[#079d75]";
    case "objects":
      return "flex max-w-[48%] shrink items-center justify-center text-center text-[clamp(16px,2.4vw,25px)] leading-snug font-bold text-[#ff4d51] [overflow-wrap:anywhere] max-sm:text-[clamp(14px,4vw,20px)]";
    case "operator":
    case "equals":
      return "shrink-0 text-[clamp(32px,5vw,44px)] leading-none font-extrabold text-[#079d75]";
    case "unknown":
      return `grid h-[clamp(52px,8vw,64px)] w-[clamp(44px,6.2vw,56px)] shrink-0 place-items-center rounded-xl text-[clamp(36px,6vw,48px)] leading-none font-bold ${
        hasAnswer
          ? isIncorrect
            ? "bg-[#ffe0e0] text-[#d94a4a]"
            : "bg-[#d7f9e8] text-[#079d75]"
          : "bg-[#d7f9e8] text-[#9cdec0]"
      }`;
    default:
      return "";
  }
}

function getLevelColor(isCompleted: boolean, isUnlocked: boolean) {
  if (isCompleted) return "bg-[#36c87a]";
  if (isUnlocked) return "bg-[#5da2f6] hover:-translate-y-1";
  return "bg-[#9ab2a9]";
}

export function MathActivity({ activity }: { activity: MathActivityConfig }) {
  const pointsStorageKey = `kiddiemath:${activity.id}:completed-levels`;
  const [points, setPoints] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const completedLevelsRef = useRef<number[]>([]);
  const [activeLevelId, setActiveLevelId] = useState<number | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>("ready");
  const [hasEarnedReward, setHasEarnedReward] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const levelCount = activity.levels.length;

  useEffect(() => {
    try {
      const savedPoints = window.localStorage.getItem(POINTS_STORAGE_KEY);
      const loadedPoints = readPoints(savedPoints);
      const savedLevels = window.localStorage.getItem(pointsStorageKey);
      const loadedLevels = readCompletedLevels(savedLevels, levelCount);

      if (savedPoints === null) {
        window.localStorage.setItem(POINTS_STORAGE_KEY, String(loadedPoints));
      }
      if (savedLevels === null) {
        window.localStorage.setItem(pointsStorageKey, JSON.stringify(loadedLevels));
      }

      setPoints(loadedPoints);
      setCompletedLevels(loadedLevels);
      completedLevelsRef.current = loadedLevels;
      setActiveLevelId(
        loadedLevels.length < levelCount ? loadedLevels.length + 1 : null,
      );
    } catch (error) {
      setStorageError(
        error instanceof Error
          ? error.message
          : "Progres tidak dapat dibaca dari penyimpanan browser.",
      );
    } finally {
      setLoaded(true);
    }
  }, [levelCount, pointsStorageKey]);

  const activeLevel = activity.levels.find(
    (level) => level.id === activeLevelId,
  );

  function openLevel(levelId: number) {
    if (levelId > completedLevels.length + 1) return;
    setActiveLevelId(levelId);
    setHasEarnedReward(false);
    setSelectedAnswer(
      completedLevels.includes(levelId)
        ? activity.levels.find((level) => level.id === levelId)?.answer ?? null
        : null,
    );
    setAnswerStatus(
      completedLevels.includes(levelId) ? "completed" : "ready",
    );
  }

  function answerQuestion(answer: number) {
    if (!activeLevel || answerStatus === "completed" || storageError) return;

    setSelectedAnswer(answer);
    if (answer !== activeLevel.answer) {
      setAnswerStatus("incorrect");
      return;
    }

    if (completedLevelsRef.current.includes(activeLevel.id)) {
      setHasEarnedReward(false);
      setAnswerStatus("completed");
      return;
    }

    let previousProgress: string | null = null;
    let progressSaved = false;

    try {
      previousProgress = window.localStorage.getItem(pointsStorageKey);
      const latestCompleted = readCompletedLevels(
        previousProgress,
        levelCount,
      );
      if (latestCompleted.includes(activeLevel.id)) {
        completedLevelsRef.current = latestCompleted;
        setCompletedLevels(latestCompleted);
        setPoints(readPoints(window.localStorage.getItem(POINTS_STORAGE_KEY)));
        setHasEarnedReward(false);
        setAnswerStatus("completed");
        return;
      }

      const nextPoints =
        readPoints(window.localStorage.getItem(POINTS_STORAGE_KEY)) +
        POINTS_PER_LEVEL;
      if (!Number.isSafeInteger(nextPoints)) {
        throw new Error("Jumlah poin melebihi batas yang didukung.");
      }

      const nextCompleted = [...latestCompleted, activeLevel.id].sort(
        (a, b) => a - b,
      );
      window.localStorage.setItem(
        pointsStorageKey,
        JSON.stringify(nextCompleted),
      );
      progressSaved = true;
      window.localStorage.setItem(POINTS_STORAGE_KEY, String(nextPoints));

      completedLevelsRef.current = nextCompleted;
      setCompletedLevels(nextCompleted);
      setPoints(nextPoints);
      setHasEarnedReward(true);
      setAnswerStatus("completed");
    } catch (error) {
      if (progressSaved) {
        try {
          if (previousProgress === null) {
            window.localStorage.removeItem(pointsStorageKey);
          } else {
            window.localStorage.setItem(pointsStorageKey, previousProgress);
          }
        } catch {
          setStorageError(
            "Poin gagal disimpan dan progres level tidak dapat dipulihkan. Muat ulang halaman sebelum melanjutkan.",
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

  function continueToNextLevel() {
    if (!activeLevel) return;
    if (!hasEarnedReward) {
      setActiveLevelId(null);
      return;
    }

    const nextLevelId = activeLevel.id + 1;
    if (nextLevelId <= levelCount) {
      openLevel(nextLevelId);
    } else {
      setActiveLevelId(null);
    }
  }

  function getLevelDescription(level: MathActivityLevel) {
    return `Level ${level.id}: ${level.question}${
      completedLevels.includes(level.id)
        ? ", selesai"
        : level.id <= completedLevels.length + 1
          ? ""
          : ", terkunci"
    }`;
  }

  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-linear-to-br from-[#e7f6ff] via-[#fafffc] to-[#e2ffed] font-sans text-[#075f4d] antialiased max-sm:from-[#c7edff] max-sm:via-[#c7edff] max-sm:to-[#c7edff]">
      <div className="absolute inset-x-0 bottom-0 h-[12%] bg-[#72d8c526]" />
      <div className="absolute inset-x-0 bottom-0 h-[5.5%] rounded-t-full bg-[#39db7a]" />

      <header className="absolute inset-x-[20%] top-[7%] z-10 flex items-center justify-between max-sm:inset-x-[5%] max-sm:top-[4%] max-sm:gap-3">
        <Link
          to="/pelajaran"
          aria-label="Kembali ke daftar pelajaran"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-white text-[#ff8738] shadow-[0_4px_8px_#17445a20] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738] max-sm:h-9 max-sm:w-9"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M19 12H5m0 0 6 6m-6-6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </Link>

        <div
          className="h-2.5 w-[48%] overflow-hidden rounded-full bg-white/80 shadow-inner max-sm:h-2"
          role="progressbar"
          aria-label={`Progres ${activity.title}`}
          aria-valuemin={0}
          aria-valuemax={levelCount}
          aria-valuenow={activeLevel?.id ?? completedLevels.length}
        >
          <div
            className="h-full rounded-full bg-[#079d75] transition-[width] duration-300"
            style={{
              width: `${((activeLevel?.id ?? completedLevels.length) / levelCount) * 100}%`,
            }}
          />
        </div>

        <div className="shrink-0 rounded-full bg-white/90 px-3 py-2 text-xs font-bold shadow-sm max-sm:px-2 max-sm:py-1.5 max-sm:text-[10px]">
          <span className="mr-1 text-[#ffdb35]" aria-hidden="true">★</span>
          {points.toLocaleString("en-US")}
        </div>
      </header>

      <div
        aria-hidden="true"
        className="absolute -right-[4%] -top-[10%] aspect-square w-[16%] rounded-full bg-[#ffe446]/80 max-sm:-right-[10%] max-sm:-top-[5%] max-sm:w-[30%]"
      />

      {!loaded ? (
        <div className="absolute inset-0 grid place-items-center text-lg font-bold">
          Memuat progres...
        </div>
      ) : activeLevel ? (
        <>
          <section
            aria-label={`${activity.title} level ${activeLevel.id}: ${activeLevel.question}`}
            className="absolute inset-x-0 top-[22%] mx-auto flex w-[min(90%,36vw,460px)] flex-col items-center max-sm:top-[22%] max-sm:w-[92%]"
          >
            <h1 className="sr-only">
              {activity.title} · Level {activeLevel.id}
            </h1>

            <div className="relative flex min-h-[clamp(122px,28vh,150px)] w-full items-center justify-center gap-[clamp(2px,0.65vw,8px)] rounded-[28px] border-2 border-[#dff4eb] bg-white px-4 py-6 shadow-[0_5px_0_#00000012] max-sm:min-h-[128px] max-sm:gap-1.5 max-sm:rounded-[24px] max-sm:px-3">
              <span className="absolute -left-4 -top-4 grid h-10 w-10 place-items-center rounded-xl bg-[#5da2f6] text-white shadow-md max-sm:-left-2 max-sm:-top-3 max-sm:h-8 max-sm:w-8">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 6h14M5 10h14M7 4v12m10-12v12M8 20h8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                </svg>
              </span>
              {activeLevel.tokens.map((token, index) => (
                <span
                  aria-hidden="true"
                  className={getTokenClass(
                    token.kind,
                    token.kind === "unknown" && selectedAnswer !== null,
                    answerStatus === "incorrect",
                  )}
                  key={`${token.kind}-${index}`}
                >
                  {token.kind === "unknown" && selectedAnswer !== null
                    ? selectedAnswer
                    : token.text}
                </span>
              ))}
            </div>

            <div className="mt-6 grid w-[90%] grid-cols-3 gap-3 max-sm:gap-2.5">
              {activeLevel.choices.map((choice, index) => {
                const colors = [
                  "bg-[#43d985]",
                  "bg-[#ff963c]",
                  "bg-[#b96df0]",
                ];
                const isCorrect =
                  answerStatus === "completed" &&
                  choice === activeLevel.answer;
                const isWrong =
                  answerStatus === "incorrect" &&
                  choice === selectedAnswer;

                return (
                  <button
                    className={`grid min-h-[clamp(70px,11vh,96px)] place-items-center rounded-[20px] text-[clamp(28px,4vw,38px)] font-bold text-white shadow-[0_5px_0_#00000018] transition hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:hover:translate-y-0 max-sm:min-h-[70px] max-sm:rounded-[17px] ${colors[index % colors.length]} ${isCorrect ? "ring-4 ring-white ring-offset-2 ring-offset-[#47d88a]" : ""} ${isWrong ? "opacity-55" : ""}`}
                    key={choice}
                    type="button"
                    disabled={answerStatus === "completed" || Boolean(storageError)}
                    onClick={() => answerQuestion(choice)}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>

            <p className="sr-only" aria-live="polite">
              {answerStatus === "incorrect"
                ? "Belum tepat! Coba lagi ya."
                : answerStatus === "completed"
                  ? hasEarnedReward
                    ? `Hebat! Kamu dapat ${POINTS_PER_LEVEL} poin!`
                    : "Level ini sudah selesai. Poin tidak diberikan lagi."
                  : "Pilih jawaban yang benar!"}
            </p>

            {answerStatus === "completed" && (
              <button
                className="mt-1 rounded-full bg-[#ff8c35] px-7 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#d66c24] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d66c24]"
                type="button"
                onClick={continueToNextLevel}
              >
                {!hasEarnedReward
                  ? "Kembali ke semua level"
                  : activeLevel.id === levelCount
                    ? "Lihat semua level"
                    : `Lanjut ke level ${activeLevel.id + 1}`}
              </button>
            )}
          </section>

          <div className="absolute bottom-[3%] left-[7%] flex items-end gap-3 max-sm:bottom-[2%] max-sm:left-[3%] max-sm:gap-1.5">
            <img
              className="w-[clamp(60px,10vw,92px)] object-contain max-sm:w-[60px]"
              src={shadowTurtle}
              alt="Shadow si kura-kura"
            />
            <div className="relative mb-8 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-[#087e62] shadow-[0_3px_8px_#17445a14] max-sm:mb-5 max-sm:px-3 max-sm:py-2 max-sm:text-[10px]">
              {answerStatus === "completed"
                ? hasEarnedReward
                  ? "Hebat! Kamu dapat 100 poin! 🌟"
                  : "Kamu sudah menyelesaikan level ini! 🌟"
                : answerStatus === "incorrect"
                  ? "Belum tepat! Coba lagi ya."
                  : "Hebat! Kamu pasti bisa! 🌟"}
              <span className="absolute -bottom-2 left-2 h-0 w-0 border-x-[8px] border-t-[9px] border-x-transparent border-t-white" />
            </div>
          </div>
        </>
      ) : (
        <section className="absolute inset-x-[8%] top-[20%] bottom-[10%] flex flex-col items-center max-sm:inset-x-[7%] max-sm:top-[16%] max-sm:bottom-[8%]">
          <h1 className="mb-2 text-center text-[clamp(26px,4vw,42px)] leading-tight font-extrabold text-[#079d75]">
            Belajar {activity.title}
          </h1>
          <p className="mb-7 text-center text-sm font-semibold text-[#347968] max-sm:mb-5 max-sm:text-xs">
            Selesaikan level untuk membuka level berikutnya dan dapatkan 100 poin!
          </p>

          {storageError && (
            <p className="mb-4 rounded-xl bg-white px-4 py-2 text-center text-sm font-semibold text-red-700 shadow" role="alert">
              {storageError}
            </p>
          )}

          <div
            aria-label={`Daftar level ${activity.title}`}
            className="grid w-full max-w-[760px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 max-sm:gap-2.5"
          >
            {activity.levels.map((level) => {
              const isCompleted = completedLevels.includes(level.id);
              const isUnlocked = level.id <= completedLevels.length + 1;
              return (
                <button
                  className={`relative flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-[22px] border-[3px] border-white/35 text-white shadow-[0_5px_0_#00000018] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f4d] disabled:cursor-not-allowed disabled:opacity-55 max-sm:min-h-[78px] max-sm:rounded-[18px] ${getLevelColor(isCompleted, isUnlocked)}`}
                  key={level.id}
                  type="button"
                  disabled={!isUnlocked || Boolean(storageError)}
                  onClick={() => openLevel(level.id)}
                  aria-label={getLevelDescription(level)}
                >
                  <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                    Level
                  </span>
                  <span className="text-2xl leading-none font-extrabold">
                    {level.id}
                  </span>
                  <span className="text-[10px] font-semibold">
                    {isCompleted ? "✓ Selesai" : isUnlocked ? "Mulai" : "🔒"}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            className="mt-auto rounded-full bg-white/90 px-5 py-2.5 text-xs font-bold text-[#087e62] shadow-sm transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e62]"
            to="/pelajaran"
          >
            Kembali ke pelajaran
          </Link>
        </section>
      )}
    </main>
  );
}
