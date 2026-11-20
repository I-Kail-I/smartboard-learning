import { useEffect } from "react";

/** URL path to the button click sound effect in the public directory. */
const CLICK_SRC = "/clicking_button_sfx.mp3";

/**
 * Plays a clicking sound when any interactive element (button, link) is
 * pressed. Add this component once in the root layout so the effect works
 * across the entire app.
 */
export function ButtonClickSound() {
  useEffect(() => {
    const audio = new Audio();
    audio.src = CLICK_SRC;
    audio.preload = "auto";
    audio.volume = 0.4;

    const handlePointerDown = (event: PointerEvent) => {
      // Only respond to the primary (left) pointer button.
      if (event.button !== 0) return;

      const target = event.target as Element | null;
      if (!target) return;

      // Walk up from the target to find a clickable element.
      const interactive = target.closest(
        "button, a, [role=button], [role=link]",
      );
      if (!interactive) return;

      // Restart the sound on every press so rapid clicks still produce audio.
      audio.currentTime = 0;
      void audio.play().catch(() => {
        // Browser may block audio before the page is fully loaded; silently
        // ignore so the app works normally regardless.
      });
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      audio.pause();
    };
  }, []);

  return null;
}