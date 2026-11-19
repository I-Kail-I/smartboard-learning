import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TRACKS = [
  "/Lagu abc Lagu anak Lagu anak Indonesia.mp3",
  "/Belajar Bentuk Angka ( Lagu Anak PAUD) DenDis Channel.mp3",
];

const MUTED_KEY = "kiddiemath:music-muted";

function readMuted() {
  try {
    return window.localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
}

function saveMuted(muted: boolean) {
  try {
    window.localStorage.setItem(MUTED_KEY, muted ? "1" : "0");
  } catch {
    // Music still works without the preference.
  }
}

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    const startMuted = readMuted();
    audio.muted = startMuted;
    audio.volume = 0.3;
    audio.preload = "auto";
    setMuted(startMuted);

    let index = 0;
    let disposed = false;
    let waitingForGesture = false;

    const tryPlay = async () => {
      if (disposed || audio.muted) return;
      try {
        await audio.play();
        stopWaitingForGesture();
      } catch {
        // Browsers block unmuted autoplay until the first interaction.
        waitForGesture();
      }
    };

    const startTrack = () => {
      audio.src = encodeURI(TRACKS[index]);
      void tryPlay();
    };

    const handleEnded = () => {
      index = (index + 1) % TRACKS.length;
      startTrack();
    };

    const handleGesture = () => {
      void tryPlay();
    };

    function waitForGesture() {
      if (waitingForGesture) return;
      waitingForGesture = true;
      window.addEventListener("pointerdown", handleGesture);
      window.addEventListener("keydown", handleGesture);
      window.addEventListener("touchstart", handleGesture, { passive: true });
    }

    function stopWaitingForGesture() {
      if (!waitingForGesture) return;
      waitingForGesture = false;
      window.removeEventListener("pointerdown", handleGesture);
      window.removeEventListener("keydown", handleGesture);
      window.removeEventListener("touchstart", handleGesture);
    }

    audio.addEventListener("ended", handleEnded);
    startTrack();

    return () => {
      disposed = true;
      stopWaitingForGesture();
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, []);

  const toggleMuted = () => {
    const audio = audioRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    saveMuted(nextMuted);

    if (!audio) return;
    audio.muted = nextMuted;
    if (nextMuted) {
      audio.pause();
    } else {
      void audio.play().catch(() => {
        // A later interaction can start it again.
      });
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMuted}
      aria-label={muted ? "Nyalakan musik" : "Matikan musik"}
      title={muted ? "Nyalakan musik" : "Matikan musik"}
      className="fixed right-4 bottom-4 z-50 grid h-10 w-10 place-items-center rounded-xl bg-white text-[#ff8738] shadow-[0_4px_10px_#17445a26] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8738] max-sm:right-3 max-sm:bottom-3 max-sm:h-9 max-sm:w-9"
    >
      {muted ? (
        <VolumeX className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Volume2 className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
