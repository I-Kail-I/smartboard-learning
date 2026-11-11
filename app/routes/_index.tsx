import shadowTurtle from "~/assets/Shadow.png";
import { Link } from "react-router";

export function meta() {
  return [
    { title: "KiddieMath | Mari Berhitung!" },
    {
      name: "description",
      content: "Belajar, bermain, dan meraih hadiah bersama KiddieMath.",
    },
  ];
}

function BookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 5.5c2.9-.9 5.7-.4 8.5 1.4v12c-2.8-1.8-5.6-2.3-8.5-1.4v-12Zm17 0c-2.9-.9-5.7-.4-8.5 1.4v12c2.8-1.8 5.6-2.3 8.5-1.4v-12Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path d="M12 7v12" stroke="#ff8c35" strokeWidth="1.5" />
    </svg>
  );
}

function GameIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.1 7.5h9.8a4.6 4.6 0 0 1 4.4 5.9l-.7 2.4a2.7 2.7 0 0 1-4.3 1.3l-2-1.6h-4.6l-2 1.6a2.7 2.7 0 0 1-4.3-1.3l-.7-2.4a4.6 4.6 0 0 1 4.4-5.9Z"
        fill="currentColor"
      />
      <path d="M7.3 10.4v4m-2-2h4m7.1-.7h.1m2.4 1.4h.1" stroke="#66a5ff" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 4h10v5.5a5 5 0 0 1-10 0V4Zm5 10.5v4m-3 1h6m-9-13H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

const activities = [
  { label: "Belajar", color: "bg-[#ff8c35]", Icon: BookIcon, to: "/pelajaran" },
  { label: "Bermain", color: "bg-[#5da2f6]", Icon: GameIcon, to: "/bermain" },
  { label: "Hadiah", color: "bg-[#ed67b3]", Icon: TrophyIcon },
];

const activityCardClass =
  "grid min-h-[clamp(56px,7vh,76px)] min-w-0 grid-cols-[40px_1fr_16px] items-center rounded-[21px] px-4 py-[9px] text-left text-white no-underline shadow-[0_7px_12px_#245d7a24,inset_0_-3px_0_#00000012] transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_16px_#245d7a2c,inset_0_-3px_0_#00000012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:min-h-[60px] max-sm:rounded-[17px] max-sm:px-[15px] max-sm:py-2 max-sm:shadow-[0_5px_0_#00000020,0_8px_14px_#176d7030]";

export default function Index() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-[#c9efff] font-sans text-[#123d36] antialiased">
      <div className="absolute inset-x-0 top-0 h-[70%] bg-linear-to-br from-[#d8f1ff] to-[#e6f7ff] max-sm:h-[67%] max-sm:from-[#c9efff] max-sm:to-[#b8e4ff]" />
      <div className="absolute inset-x-0 top-[70%] bottom-0 bg-linear-to-br from-[#d5ffe2] to-[#c7fbd9] max-sm:top-[67%] max-sm:bg-[#68e1aa]" />

      <div className="absolute left-[2.5%] top-[2.5%] z-10 flex items-center gap-2 text-[clamp(10px,1vw,13px)] font-semibold text-[#005d4a] max-sm:left-[5%] max-sm:top-[3.5%] max-sm:gap-[7px] max-sm:text-[11px]">
        <span className="grid aspect-square w-[clamp(25px,3vw,34px)] place-items-center rounded-full bg-white text-[#ff8c35] shadow-[0_2px_6px_#557a6b22] max-sm:w-[27px]">
          <BookIcon className="h-[58%] w-[58%]" />
        </span>
        <span>KiddieMath</span>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[18.8%] top-[9.5%] aspect-square w-[7%] rounded-full bg-[#ffdf3f] shadow-[0_8px_26px_#ffdf3f55] max-sm:left-auto max-sm:right-[-9%] max-sm:top-[-1%] max-sm:w-[31%] max-sm:shadow-[0_0_0_4px_#ffdf3f99,0_8px_25px_#ffdf3f44]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[4%] left-[25%] h-[3.5%] w-[5%] rounded-full bg-white/45 max-sm:left-[11%] max-sm:top-[5%] max-sm:bottom-auto max-sm:h-[2%] max-sm:w-[10%] max-sm:bg-white/65"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[5.5%] right-[25%] h-[4.5%] w-[7%] rounded-full bg-white/45 max-sm:hidden"
      />

      <img
        className="absolute left-[23%] top-[13%] w-[26%] max-w-[360px] object-contain max-sm:left-[29%] max-sm:top-[8%] max-sm:w-[42%] max-sm:max-w-[195px]"
        src={shadowTurtle}
        alt="Shadow the turtle mascot"
      />

      <div className="absolute left-[21%] top-[57%] w-[34%] text-center max-sm:left-[5%] max-sm:top-[32%] max-sm:w-[90%]">
        <h1 className="m-0 text-[clamp(30px,4.2vw,58px)] leading-[0.98] font-extrabold tracking-[-0.035em] text-[#5da2f6] drop-shadow-[0_3px_4px_#376eae24] max-sm:text-[clamp(34px,10vw,42px)] max-sm:leading-[0.94]">
          <span className="mb-[5px] block text-[0.72em] tracking-[-0.02em] text-[#ff8c35] max-sm:mb-1">
            Mari
          </span>
          Berhitung!
        </h1>
        <p className="mt-[10px] inline-block rounded-full bg-white/90 px-[17px] py-[7px] text-[clamp(10px,1.1vw,13px)] font-semibold text-[#00644d] max-sm:mt-2 max-sm:px-[11px] max-sm:py-[5px] max-sm:text-[10px]">
          Ayo belajar matematika!
        </p>
      </div>

      <nav
        className="absolute left-[58%] top-[27%] grid w-[23.5%] gap-3 max-sm:inset-x-[7.5%] max-sm:top-auto max-sm:bottom-[9%] max-sm:w-auto max-sm:gap-[10px]"
        aria-label="Aktivitas"
      >
        {activities.map(({ label, color, Icon, to }) => {
          const contents = (
            <>
              <span className="grid aspect-square w-10 place-items-center rounded-[10px] bg-white/35">
                <Icon className="h-6 w-6" />
              </span>
              <span className="overflow-hidden pl-3 text-[clamp(12px,1.7vw,18px)] font-bold tracking-[0.035em] text-ellipsis uppercase whitespace-nowrap max-sm:pl-[11px] max-sm:text-[14px]">
                {label}
              </span>
              <span className="justify-self-end text-[30px] leading-none font-light max-sm:text-[27px]" aria-hidden="true">
                ›
              </span>
            </>
          );
          const className = `${activityCardClass} ${color}`;

          return to ? (
            <Link className={className} key={label} to={to}>
              {contents}
            </Link>
          ) : (
            <button
              className={className}
              key={label}
              type="button"
              disabled
              aria-label={`${label} (segera hadir)`}
            >
              {contents}
            </button>
          );
        })}
      </nav>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-6 rounded-t-[48px] bg-[#19c65e] max-sm:hidden"
      />
    </main>
  );
}
