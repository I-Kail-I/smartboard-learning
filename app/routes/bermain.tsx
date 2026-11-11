import { Link } from "react-router";

type Game = {
  id: string;
  title: string;
  description: string;
  tag?: string;
  theme: "adventure" | "balloons";
};

const games: Game[] = [
  {
    id: "petualangan-angka",
    title: "Petualangan Angka",
    description: "Lari dan kumpulkan angka yang benar!",
    theme: "adventure",
  },
  {
    id: "balon-berhitung",
    title: "Balon Berhitung",
    description: "Pecahkan balon sesuai urutan angka!",
    theme: "balloons",
  },
];

function AdventureArtwork() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Bukit hijau dan jalan berkelok"
    >
      <defs>
        <linearGradient id="adventure-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#92e7ef" />
          <stop offset="1" stopColor="#daf8de" />
        </linearGradient>
        <linearGradient id="adventure-hill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8fe367" />
          <stop offset="1" stopColor="#32bb70" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#adventure-sky)" />
      <g fill="#fff" opacity=".8">
        <ellipse cx="93" cy="33" rx="23" ry="10" />
        <circle cx="82" cy="30" r="13" />
        <circle cx="100" cy="26" r="16" />
        <ellipse cx="248" cy="48" rx="27" ry="9" />
        <circle cx="238" cy="43" r="12" />
        <circle cx="257" cy="41" r="14" />
      </g>
      <path d="M0 104 72 49l74 54 68-60 106 64v73H0Z" fill="#9ad58e" />
      <path d="m0 122 73-58 81 59 72-61 94 60v58H0Z" fill="#59c867" />
      <path
        d="M0 151c54-21 75-14 112-28 37-14 49-46 93-47 41-1 67 22 115 4v100H0Z"
        fill="url(#adventure-hill)"
      />
      <path
        d="M-8 177c48-9 90-36 125-38 34-2 43 21 78 13 27-6 28-34 60-37 23-2 43 5 76-5"
        fill="none"
        stroke="#f8df83"
        strokeLinecap="round"
        strokeWidth="10"
      />
      <path
        d="M-8 177c48-9 90-36 125-38 34-2 43 21 78 13 27-6 28-34 60-37 23-2 43 5 76-5"
        fill="none"
        stroke="#fff4b6"
        strokeDasharray="2 12"
        strokeLinecap="round"
        strokeWidth="2"
      />
      {[42, 91, 174, 245, 287].map((x, index) => (
        <g
          key={x}
          transform={`translate(${x} ${[124, 92, 116, 78, 111][index]})`}
        >
          <circle r="9" fill="#ffe947" stroke="#f4ad30" strokeWidth="2" />
          <text
            dominantBaseline="central"
            fill="#148b66"
            fontSize="10"
            fontWeight="800"
            textAnchor="middle"
          >
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BalloonArtwork() {
  const balloons = [
    { x: 45, y: 58, color: "#f64c46", number: "5", rotate: -9 },
    { x: 112, y: 41, color: "#55cb70", number: "2", rotate: 8 },
    { x: 177, y: 70, color: "#ffc735", number: "3", rotate: -5 },
    { x: 244, y: 45, color: "#e84d59", number: "8", rotate: 7 },
    { x: 284, y: 83, color: "#30bfe3", number: "9", rotate: -7 },
    { x: 77, y: 105, color: "#ff9f38", number: "1", rotate: 6 },
  ];

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Balon warna-warni dengan angka"
    >
      <defs>
        <linearGradient id="balloon-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#9cecf0" />
          <stop offset="1" stopColor="#58c8cf" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#balloon-sky)" />
      <g fill="#fff" opacity=".55">
        <ellipse cx="150" cy="47" rx="26" ry="9" />
        <circle cx="139" cy="44" r="12" />
        <circle cx="157" cy="39" r="15" />
      </g>
      {balloons.map(({ x, y, color, number, rotate }) => (
        <g key={number} transform={`rotate(${rotate} ${x} ${y})`}>
          <path
            d={`M${x} ${y + 22}q-3 42 5 88`}
            fill="none"
            stroke="#fff9"
            strokeWidth="1.5"
          />
          <ellipse cx={x - 5} cy={y - 5} rx="4" ry="9" fill="#fff7" />
          <ellipse cx={x} cy={y} rx="23" ry="29" fill={color} />
          <path d={`m${x - 4} ${y + 27} 8 0-4 9Z`} fill={color} />
          <text
            dominantBaseline="central"
            fill="white"
            fontSize="15"
            fontWeight="800"
            textAnchor="middle"
            x={x}
            y={y + 1}
          >
            {number}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GameArtwork({ theme }: { theme: Game["theme"] }) {
  return theme === "adventure" ? <AdventureArtwork /> : <BalloonArtwork />;
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 10V7a5 5 0 0 1 10 0v3h1.2a1.8 1.8 0 0 1 1.8 1.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 20.2v-8.4A1.8 1.8 0 0 1 5.8 10H7Zm2 0h6V7a3 3 0 0 0-6 0v3Z" />
    </svg>
  );
}

export function meta() {
  return [
    { title: "Waktunya Bermain! | KiddieMath" },
    {
      name: "description",
      content: "Pilih permainan matematika dan kumpulkan angka.",
    },
  ];
}

export default function Bermain() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-[#b9e5fb] font-sans text-[#075f4d] antialiased">
      <div
        aria-hidden="true"
        className="absolute -left-[3%] -top-[9%] aspect-square w-[15%] rounded-full border-[5px] border-[#ffe879] bg-[#ffdf43] shadow-[0_0_0_5px_#ffdf4333] max-sm:-left-[9%] max-sm:-top-[6%] max-sm:w-[31%]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[5%] top-[17%] h-6 w-[7%] rounded-full bg-white/45 max-sm:left-[8%] max-sm:top-[14%] max-sm:w-[17%]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[7%] top-[15%] h-8 w-8 rounded-full bg-white/45 max-sm:left-[11%] max-sm:top-[13%] max-sm:h-7 max-sm:w-7"
      />
      <div
        aria-hidden="true"
        className="absolute right-[9%] top-[29%] h-5 w-[5%] rounded-full bg-white/30 max-sm:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute right-[11%] top-[27%] h-7 w-7 rounded-full bg-white/30 max-sm:hidden"
      />

      <div className="absolute inset-x-0 bottom-0 top-[75%] rounded-t-[100px] bg-[#81edaa] max-sm:top-[44%] max-sm:rounded-t-[64px]" />
      <div className="absolute inset-x-0 bottom-0 top-[86%] rounded-t-[100px] bg-[#68e3a0] max-sm:top-[48%] max-sm:rounded-t-[60px]" />

      <header className="absolute left-[16%] top-[13%] z-10 flex items-start gap-4 max-sm:left-[5%] max-sm:top-[5%] max-sm:gap-3">
        <Link
          to="/"
          aria-label="Kembali ke halaman utama"
          className="mt-4 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#ff8738] shadow-[0_4px_8px_#17445a20] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738] max-sm:mt-0 max-sm:h-9 max-sm:w-9 max-sm:rounded-[10px]"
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
        <div>
          <p className="m-0 text-[clamp(16px,1.8vw,22px)] leading-none font-extrabold text-white">
            Waktunya
          </p>
          <h1 className="mt-1 text-[clamp(26px,3vw,38px)] leading-none font-extrabold text-[#5ca2f7]">
            Bermain!
          </h1>
          <p className="mt-3 text-[clamp(10px,1vw,12px)] font-bold text-[#075f4d] max-sm:mt-1">
            Main sambil belajar seru!
          </p>
        </div>
      </header>

      <section
        aria-label="Pilih permainan"
        className="absolute left-1/2 top-[31%] grid w-[68%] max-w-[820px] -translate-x-1/2 grid-cols-3 gap-[clamp(14px,2vw,24px)] max-sm:inset-x-[9%] max-sm:top-[24%] max-sm:w-auto max-sm:translate-x-0 max-sm:grid-cols-1 max-sm:gap-[clamp(12px,2vh,18px)]"
      >
        {games.map((game) => (
          <article
            key={game.id}
            className="relative flex h-[min(31vh,300px)] min-h-[250px] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_10px_20px_#16634b26] max-sm:h-[clamp(140px,20vh,170px)] max-sm:min-h-0 max-sm:flex-row max-sm:rounded-[20px]"
          >
            <div className="relative h-[40%] shrink-0 overflow-hidden max-sm:h-full max-sm:w-[46%]">
              <GameArtwork theme={game.theme} />
            </div>

            <div className="flex min-h-0 flex-1 flex-col p-[clamp(12px,1.2vw,17px)] max-sm:p-3">
              <div className="flex items-start justify-between gap-2">
                <h2
                  className={`m-0 text-[clamp(14px,1.3vw,18px)] leading-tight font-extrabold ${
                    game.theme === "adventure"
                      ? "text-[#075f4d]"
                      : "text-[#68309a]"
                  } max-sm:text-[clamp(12px,3.4vw,15px)]`}
                >
                  {game.title}
                </h2>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                    game.theme === "adventure"
                      ? "bg-[#d5f8e8] text-[#20bd7a]"
                      : "bg-[#f0d8ff] text-[#a647e5]"
                  }`}
                  aria-hidden="true"
                >
                  {game.theme === "adventure" ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="m13.5 2-1 7h5L10.5 22l1-9h-5L13.5 2Z" />
                    </svg>
                  ) : (
                    <span className="text-sm font-extrabold">?</span>
                  )}
                </span>
              </div>
              <p className="mt-1 text-[clamp(9px,0.9vw,11px)] leading-snug font-medium text-[#176f5d] max-sm:mt-1 max-sm:text-[10px]">
                {game.description}
              </p>
              <Link
                to={`/bermain/${game.id}`}
                className={`mt-auto min-h-9 w-full flex items-center justify-center rounded-[11px] text-xs font-extrabold text-white shadow-[0_4px_0_#0000001c] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075f4d] max-sm:min-h-8 max-sm:rounded-[9px] max-sm:text-[10px] ${
                  game.theme === "adventure" ? "bg-[#ff8c35]" : "bg-[#a77bf6]"
                }`}
              >
                MAIN
              </Link>
            </div>
          </article>
        ))}

        <article className="relative flex h-[min(31vh,300px)] min-h-[250px] flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-[#c7dce9] bg-white/45 text-center text-[#8b9eaa] max-sm:h-[clamp(100px,14vh,120px)] max-sm:min-h-0 max-sm:rounded-[20px]">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#dfe8ed] max-sm:h-9 max-sm:w-9">
            <LockIcon className="h-5 w-5 text-[#a6b8c2] max-sm:h-4 max-sm:w-4" />
          </span>
          <h2 className="mt-3 text-sm font-extrabold max-sm:mt-2 max-sm:text-xs">
            Segera Hadir
          </h2>
          <span className="mt-2 rounded-full bg-[#e1ebf0] px-4 py-1 text-[10px] font-bold text-[#879aa6] max-sm:mt-1">
            Kuis Hutan
          </span>
          <LockIcon className="absolute bottom-5 h-7 w-7 text-[#d2e0e7] max-sm:hidden" />
        </article>
      </section>

    </main>
  );
}
