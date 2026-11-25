import shadowTurtle from "~/assets/Shadow.png";
import { Link } from "react-router";
import { BookOpen, ChevronRight, Gamepad2, Trophy } from "lucide-react";
import { clsx } from "clsx";
import { BackgroundMusic } from "~/components/BackgroundMusic";

export function meta() {
  return [
    { title: "KiddieMath | Mari Berhitung!" },
    {
      name: "description",
      content: "Belajar, bermain, dan meraih hadiah bersama KiddieMath.",
    },
  ];
}

const activities = [
  { label: "Belajar", color: "bg-[#ff8c35]", Icon: BookOpen, to: "/pelajaran" },
  { label: "Bermain", color: "bg-[#5da2f6]", Icon: Gamepad2, to: "/bermain" },
  { label: "Hadiah", color: "bg-[#ed67b3]", Icon: Trophy, to: "/hadiah" },
];

const activityCardClass =
  "grid min-h-[clamp(56px,7vh,76px)] min-w-0 grid-cols-[40px_1fr_16px] items-center rounded-[21px] px-4 py-[9px] text-left text-white no-underline shadow-[0_7px_12px_#245d7a24,inset_0_-3px_0_#00000012] transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_16px_#245d7a2c,inset_0_-3px_0_#00000012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:min-h-[60px] max-sm:rounded-[17px] max-sm:px-[15px] max-sm:py-2 max-sm:shadow-[0_5px_0_#00000020,0_8px_14px_#176d7030]";

export default function Index() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-[#c9efff] font-sans text-[#123d36] antialiased">
      <BackgroundMusic />
      <div className="absolute inset-x-0 top-0 h-[70%] bg-linear-to-br from-[#d8f1ff] to-[#e6f7ff] max-sm:h-[67%] max-sm:from-[#c9efff] max-sm:to-[#b8e4ff]" />
      <div className="absolute inset-x-0 top-[70%] bottom-0 bg-linear-to-br from-[#d5ffe2] to-[#c7fbd9] max-sm:top-[67%] max-sm:bg-[#68e1aa]" />

      <div className="absolute left-[2.5%] top-[2.5%] z-10 flex items-center gap-2 text-[clamp(10px,1vw,13px)] font-semibold text-[#005d4a] max-sm:left-[5%] max-sm:top-[3.5%] max-sm:gap-[7px] max-sm:text-[11px]">
        <span className="grid aspect-square w-[clamp(25px,3vw,34px)] place-items-center rounded-full bg-white text-[#ff8c35] shadow-[0_2px_6px_#557a6b22] max-sm:w-[27px]">
          <BookOpen className="h-[58%] w-[58%]" aria-hidden="true" />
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
        alt="Shadow si kura-kura"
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
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="overflow-hidden pl-3 text-[clamp(12px,1.7vw,18px)] font-bold tracking-[0.035em] text-ellipsis uppercase whitespace-nowrap max-sm:pl-[11px] max-sm:text-[14px]">
                {label}
              </span>
              <span className="justify-self-end" aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </span>
            </>
          );
          const className = clsx(activityCardClass, color);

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
