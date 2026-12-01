import { useEffect, useRef, useState } from "react";
import {
  Clapperboard,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

type LessonVideoPlayerProps = {
  title: string;
  src?: string;
  poster?: string;
  notAvailable?: boolean;
};

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "0:00";
  const totalSeconds = Math.floor(value);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

const controlButtonClass =
  "grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8cf0bf]";

export function LessonVideoPlayer({
  title,
  src,
  poster,
  notAvailable = true,
}: LessonVideoPlayerProps) {
  const hasVideo = !notAvailable && Boolean(src);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = false;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setHasError(false);
    setIsMuted(false);
  }, [src]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }

  function seek(value: number) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = value;
    setCurrentTime(value);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  async function toggleFullscreen() {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await player.requestFullscreen();
      }
    } catch {
      // Browser menolak mode layar penuh; video tetap bisa ditonton.
    }
  }

  return (
    <div
      ref={playerRef}
      className="lesson-video-player w-full overflow-hidden rounded-[clamp(20px,2.2vw,26px)] border-2 border-[#dff4eb] bg-white shadow-[0_5px_0_#00000012]"
    >
      <div className="flex items-center justify-between gap-3 px-[clamp(12px,1.4vw,18px)] py-2.5 max-sm:py-2">
        <p className="m-0 flex min-w-0 items-center gap-2 text-[clamp(10px,1vw,12px)] font-extrabold text-[#347968]">
          <Clapperboard
            className="h-4 w-4 shrink-0 text-[#079d75]"
            aria-hidden="true"
          />
          <span className="truncate">Video pembelajaran</span>
        </p>

        {hasVideo ? (
          duration > 0 ? (
            <span className="shrink-0 text-[10px] font-bold tabular-nums text-[#70a596]">
              {formatTime(duration)}
            </span>
          ) : null
        ) : (
          <span className="shrink-0 rounded-full bg-[#fff0d1] px-2.5 py-1 text-[9px] font-extrabold tracking-[0.08em] text-[#a4650d] uppercase">
            Segera datang
          </span>
        )}
      </div>

      <div className="lesson-video-stage relative h-[clamp(112px,21vh,200px)] w-full overflow-hidden bg-[#0b3a31]">
        {hasVideo ? (
          <>
            <video
              ref={videoRef}
              className="h-full w-full cursor-pointer object-contain"
              src={src}
              poster={poster}
              playsInline
              preload="metadata"
              aria-label={`Video pembelajaran: ${title}`}
              onClick={togglePlayback}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onTimeUpdate={(event) =>
                setCurrentTime(event.currentTarget.currentTime)
              }
              onLoadedMetadata={(event) =>
                setDuration(event.currentTarget.duration)
              }
              onError={() => setHasError(true)}
            />

            {hasError ? (
              <div className="absolute inset-0 grid place-items-center bg-[#0b3a31] px-6 text-center">
                <div>
                  <p className="m-0 text-sm font-extrabold text-white">
                    Video gagal dimuat
                  </p>
                  <p className="m-0 mt-1 text-[11px] font-semibold text-[#a7d9c8]">
                    Periksa koneksi internet, lalu coba lagi.
                  </p>
                </div>
              </div>
            ) : isPlaying ? null : (
              <button
                className="group absolute inset-0 grid place-items-center bg-[#052721]/25 transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#8cf0bf]"
                type="button"
                onClick={togglePlayback}
                aria-label="Putar video"
              >
                <span className="grid h-[clamp(42px,5vw,56px)] w-[clamp(42px,5vw,56px)] place-items-center rounded-full bg-white text-[#079d75] shadow-[0_6px_16px_#001a1533] transition group-hover:scale-105">
                  <Play
                    className="ml-0.5 h-5 w-5"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="grid h-full place-items-center px-5 text-center">
            <div className="flex flex-col items-center">
              <span className="mb-2 grid h-[clamp(34px,4.4vw,44px)] w-[clamp(34px,4.4vw,44px)] place-items-center rounded-[clamp(12px,1.6vw,16px)] bg-white/10 text-[#9ff3cb] ring-1 ring-white/15">
                <Play
                  className="h-[clamp(16px,2vw,20px)] w-[clamp(16px,2vw,20px)]"
                  fill="currentColor"
                  aria-hidden="true"
                />
              </span>
              <p className="m-0 text-[clamp(14px,1.5vw,17px)] leading-tight font-extrabold text-white">
                Belum tersedia
              </p>
              <p className="m-0 mt-1 max-w-[30ch] text-[clamp(10px,1vw,11px)] leading-snug font-semibold text-[#9ccfbd]">
                Nantikan video belajarnya ya!
              </p>
            </div>
          </div>
        )}
      </div>

      {hasVideo && (
        <div className="flex items-center gap-2 bg-[#0b3a31] px-2.5 py-2 text-white">
          <button
            className={controlButtonClass}
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Jeda video" : "Putar video"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            )}
          </button>

          <span className="w-9 shrink-0 text-center text-[11px] font-semibold tabular-nums text-[#a7d9c8]">
            {formatTime(currentTime)}
          </span>

          <input
            className="h-4 min-w-0 flex-1 cursor-pointer accent-[#43d985] disabled:cursor-default"
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Posisi video"
            disabled={!duration}
          />

          <span className="w-9 shrink-0 text-center text-[11px] font-semibold tabular-nums text-[#a7d9c8]">
            {formatTime(duration)}
          </span>

          <button
            className={controlButtonClass}
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Nyalakan suara" : "Bisukan suara"}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            className={controlButtonClass}
            type="button"
            onClick={toggleFullscreen}
            aria-label="Layar penuh"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
