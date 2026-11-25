import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Check, Gift } from "lucide-react";
import { clsx } from "clsx";
import shadowTurtle from "~/assets/Shadow.png";
import {
  POINTS_PER_LEVEL,
  useProgress,
  useProgressHydrated,
  useStorageError,
} from "~/stores/progress";

// 3D emoji set (Microsoft Fluent Emoji, MIT licensed), served straight from GitHub.
const IMG =
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets";

type Reward = {
  id: string;
  name: string;
  description: string;
  cost: number;
  image: string;
  stage: string; // card header background
  accent: string; // title colour
  bar: string; // progress bar colour
};

const rewards: Reward[] = [
  {
    id: "shadow-party-hat",
    name: "Topi Pesta Shadow",
    description: "Topi ceria untuk teman kura-kura kesayanganmu.",
    cost: 100,
    image: `${IMG}/Party%20popper/3D/party_popper_3d.png`,
    stage: "bg-[#ffe3a8]",
    accent: "text-[#a8630f]",
    bar: "bg-[#f5a524]",
  },
  {
    id: "rainbow-sticker",
    name: "Stiker Pelangi",
    description: "Stiker warna-warni untuk koleksi hebatmu.",
    cost: 200,
    image: `${IMG}/Rainbow/3D/rainbow_3d.png`,
    stage: "bg-[#dcd2ff]",
    accent: "text-[#6b3fa8]",
    bar: "bg-[#9a6fe0]",
  },
  {
    id: "star-crown",
    name: "Mahkota Bintang",
    description: "Tanda bahwa kamu sudah berusaha dengan hebat.",
    cost: 300,
    image: `${IMG}/Crown/3D/crown_3d.png`,
    stage: "bg-[#ffec9e]",
    accent: "text-[#8f640b]",
    bar: "bg-[#e8b620]",
  },
  {
    id: "magic-wand",
    name: "Tongkat Ajaib",
    description: "Perlengkapan ajaib untuk petualangan berhitung.",
    cost: 400,
    image: `${IMG}/Magic%20wand/3D/magic_wand_3d.png`,
    stage: "bg-[#cdebfb]",
    accent: "text-[#26628f]",
    bar: "bg-[#3f9ad6]",
  },
  {
    id: "golden-trophy",
    name: "Piala Emas",
    description: "Piala istimewa untuk usaha belajarmu.",
    cost: 500,
    image: `${IMG}/Trophy/3D/trophy_3d.png`,
    stage: "bg-[#c9f0d0]",
    accent: "text-[#1c744b]",
    bar: "bg-[#2fae6c]",
  },
];

const STAR_IMG = `${IMG}/Star/3D/star_3d.png`;

export function meta() {
  return [
    { title: "Hadiah | KiddieMath" },
    {
      name: "description",
      content: "Tukarkan poin belajarmu dengan hadiah seru.",
    },
  ];
}

export default function Hadiah() {
  const points = useProgress((state) => state.points);
  const redeemedRewards = useProgress((state) => state.redeemedRewards);
  const redeemReward = useProgress((state) => state.redeemReward);
  const hydrated = useProgressHydrated();
  const storageError = useStorageError();
  const [message, setMessage] = useState("");

  const redeemedCount = rewards.filter((reward) =>
    redeemedRewards.includes(reward.id),
  ).length;

  function redeem(id: string, cost: number, name: string) {
    const result = redeemReward(id, cost);
    if (result === "redeemed") {
      setMessage(`${name} berhasil ditukar. Selamat menikmati!`);
    } else if (result === "already") {
      setMessage("Hadiah ini sudah pernah kamu tukar.");
    } else if (result === "insufficient") {
      setMessage("Poinmu belum cukup untuk menukar hadiah ini.");
    } else if (result === "storage-error") {
      setMessage("Hadiah belum bisa disimpan. Coba lagi nanti.");
    } else if (result === "invalid") {
      setMessage("Hadiah ini belum bisa ditukar.");
    }
  }

  return (
    <main className="relative isolate min-h-dvh overflow-x-hidden bg-[#b9e5fb] font-sans text-[#075f4d] antialiased">
      {/* Backdrop: sky, sun, two hills. Kept quiet so the rewards are the focus. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[68dvh] bg-linear-to-b from-[#b9e5fb] to-[#e1f8ff]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[20dvh] rounded-t-[45%] bg-[#81edaa]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[9dvh] rounded-t-[45%] bg-[#68e3a0]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[4%] -top-[8dvh] aspect-square w-[17%] rounded-full bg-[#ffdf43] shadow-[0_0_0_14px_#ffdf4340,0_0_0_32px_#ffdf4322] max-sm:-left-[12%] max-sm:-top-[5dvh] max-sm:w-[36%]"
      />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-[min(90%,980px)] items-center justify-between gap-4 pt-[5vh]">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/"
            aria-label="Kembali ke halaman utama"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#ff8738] shadow-[0_4px_0_#17445a1f] transition active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="m-0 text-[clamp(28px,3.2vw,42px)] leading-none font-extrabold text-[#2f7fe8]">
              Dapat Hadiah!
            </h1>
            <p className="mt-1.5 mb-0 text-[clamp(12px,1.1vw,14px)] font-bold text-[#075f4d]">
              Setiap level selesai memberi {POINTS_PER_LEVEL} poin.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <div className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-2 text-[clamp(14px,1.4vw,18px)] font-extrabold shadow-[0_4px_0_#17445a1f]">
            <img
              src={STAR_IMG}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span>{hydrated ? points.toLocaleString("id-ID") : "—"} Poin</span>
          </div>
          {storageError && (
            <p
              className="m-0 max-w-52 rounded-lg bg-white/95 px-2 py-1 text-right text-xs font-medium text-red-700 shadow-sm"
              role="alert"
            >
              {storageError}
            </p>
          )}
        </div>
      </header>

      <section
        aria-label="Hadiah yang bisa ditukar"
        className="relative z-10 mx-auto mt-8 flex w-[min(90%,980px)] flex-col gap-5 pb-36 max-sm:pb-32"
      >
        {message && (
          <p
            aria-live="polite"
            className="mx-auto m-0 rounded-full bg-white px-5 py-2.5 text-center text-sm font-bold text-[#087e62] shadow-[0_4px_0_#17445a1f]"
            role="status"
          >
            {message}
          </p>
        )}

        {!hydrated ? (
          <p
            aria-busy="true"
            className="m-0 rounded-3xl bg-white/90 p-6 text-center font-bold shadow-sm"
          >
            Memuat koleksi hadiahmu...
          </p>
        ) : (
          <>
            {/* Collection shelf: each slot fills in with the reward once owned */}
            <div className="flex flex-col gap-3 rounded-3xl bg-white/95 px-5 py-4 shadow-[0_6px_0_#17445a14] sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 text-base font-extrabold text-[#075f4d]">
                {redeemedCount} dari {rewards.length} hadiah sudah kamu tukar
              </p>
              <ul
                aria-hidden="true"
                className="m-0 flex list-none items-center gap-2 p-0"
              >
                {rewards.map((reward) => {
                  const owned = redeemedRewards.includes(reward.id);
                  return (
                    <li
                      key={reward.id}
                      className={clsx(
                        "grid h-12 w-12 place-items-center rounded-2xl",
                        owned
                          ? reward.stage
                          : "border-2 border-dashed border-[#c9d9d3] bg-[#f1f6f4]",
                      )}
                    >
                      <img
                        src={reward.image}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                        className={clsx(
                          "h-8 w-8 object-contain",
                          !owned && "opacity-25 brightness-0",
                        )}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Rewards */}
            <div className="flex flex-wrap justify-center gap-5">
              {rewards.map((reward) => {
                const isRedeemed = redeemedRewards.includes(reward.id);
                const canAfford = points >= reward.cost;
                const pointsNeeded = Math.max(reward.cost - points, 0);
                const progress = Math.min((points / reward.cost) * 100, 100);

                return (
                  <article
                    aria-labelledby={`reward-${reward.id}`}
                    className="flex w-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_8px_0_#17445a14,0_16px_28px_#16634b22] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] max-sm:flex-row"
                    key={reward.id}
                  >
                    <div
                      className={`relative grid h-44 shrink-0 place-items-center ${reward.stage} max-sm:h-auto max-sm:min-h-40 max-sm:w-[36%]`}
                    >
                      {/* spotlight behind the item */}
                      <span
                        aria-hidden="true"
                        className="absolute h-32 w-32 rounded-full bg-white/60 max-sm:h-24 max-sm:w-24"
                      />
                      <img
                        src={reward.image}
                        alt=""
                        width={112}
                        height={112}
                        loading="lazy"
                        className={clsx(
                          "relative h-28 w-28 object-contain drop-shadow-[0_8px_8px_#00000026] max-sm:h-20 max-sm:w-20",
                          !isRedeemed && !canAfford && "saturate-50",
                        )}
                      />
                      {isRedeemed && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#20a978] px-2.5 py-1 text-xs font-extrabold text-white max-sm:top-2 max-sm:right-2 max-sm:px-2">
                          <Check
                            className="h-3.5 w-3.5"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                          Dimiliki
                        </span>
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1 p-5 max-sm:justify-center max-sm:p-4">
                      <h2
                        className={`m-0 text-xl leading-tight font-extrabold max-sm:text-lg ${reward.accent}`}
                        id={`reward-${reward.id}`}
                      >
                        {reward.name}
                      </h2>
                      <p className="m-0 line-clamp-2 text-sm leading-snug font-medium text-[#47796e]">
                        {reward.description}
                      </p>

                      <div className="mt-auto flex flex-col gap-3 pt-4 max-sm:gap-2 max-sm:pt-3">
                        {/* cost + progress toward it */}
                        <div className="flex items-center gap-2">
                          <img
                            src={STAR_IMG}
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5 shrink-0 object-contain"
                          />
                          <span className="shrink-0 text-sm font-extrabold text-[#8f640b]">
                            {reward.cost.toLocaleString("id-ID")} poin
                          </span>
                          {!isRedeemed && (
                            <div
                              role="progressbar"
                              aria-label={`Poin terkumpul untuk ${reward.name}`}
                              aria-valuemin={0}
                              aria-valuemax={reward.cost}
                              aria-valuenow={Math.min(points, reward.cost)}
                              className="ml-1 h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#e8f0ed]"
                            >
                              <div
                                className={`h-full rounded-full transition-[width] duration-500 ${reward.bar}`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          )}
                        </div>

                        <button
                          aria-label={
                            isRedeemed
                              ? `${reward.name} sudah ditukar`
                              : canAfford
                                ? `Tukar ${reward.name} dengan ${reward.cost} poin`
                                : `Kurang ${pointsNeeded} poin untuk menukar ${reward.name}`
                          }
                          className={clsx(
                            "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d66c24] max-sm:min-h-10 max-sm:text-xs",
                            isRedeemed
                              ? "cursor-default bg-[#e3f6ed] text-[#17835d]"
                              : canAfford && !storageError
                                ? "bg-[#ff8c35] text-white shadow-[0_4px_0_#d66c24] hover:brightness-105 active:translate-y-1 active:shadow-none"
                                : "cursor-not-allowed bg-[#e8f0ed] text-[#6f8a82]",
                          )}
                          disabled={
                            isRedeemed || !canAfford || Boolean(storageError)
                          }
                          type="button"
                          onClick={() =>
                            redeem(reward.id, reward.cost, reward.name)
                          }
                        >
                          {isRedeemed ? (
                            <>
                              <Check
                                className="h-4 w-4"
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                              Sudah ditukar
                            </>
                          ) : canAfford ? (
                            <>
                              <Gift className="h-4 w-4" aria-hidden="true" />
                              Tukar sekarang
                            </>
                          ) : (
                            `Kurang ${pointsNeeded} poin`
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      <div className="pointer-events-none absolute bottom-1 left-[5%] z-10 flex items-end gap-2 max-sm:bottom-0 max-sm:left-[2%]">
        <img
          className="w-[clamp(58px,8vw,82px)] object-contain max-sm:w-[48px]"
          src={shadowTurtle}
          alt=""
        />
        <p className="mb-5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-[#087e62] shadow-md sm:mb-7 sm:text-sm">
          Ayo kumpulkan semuanya!
        </p>
      </div>
    </main>
  );
}
