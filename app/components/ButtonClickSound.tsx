import { useEffect, type CSSProperties } from "react";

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

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const interactive = target.closest<HTMLElement>(
        "button, a, [role=button], [role=link]",
      );
      if (!interactive || interactive.dataset.sparkClickReady === "true") {
        if (interactive?.dataset.sparkClickReady === "true") {
          delete interactive.dataset.sparkClickReady;
        }
        return;
      }

      if (
        interactive.hasAttribute("disabled") ||
        interactive.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      const rect =
        typeof interactive.getBoundingClientRect === "function"
          ? interactive.getBoundingClientRect()
          : null;
      const x =
        event.detail === 0
          ? (rect?.left ?? 0) + (rect?.width ?? 0) / 2
          : event.clientX;
      const y =
        event.detail === 0
          ? (rect?.top ?? 0) + (rect?.height ?? 0) / 2
          : event.clientY;

      const sparkle = document.createElement("div");
      sparkle.className = "click-sparkle";
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.setAttribute("aria-hidden", "true");

      const colors = ["#fff7a8", "#43d985", "#ff963c", "#b96df0", "#5da2f6"];
      for (let index = 0; index < 14; index += 1) {
        const particle = document.createElement("span");
        const style = {
          "--spark-angle": `${index * (360 / 14)}deg`,
          "--spark-distance": `${28 + (index % 4) * 8}px`,
          "--spark-delay": `${(index % 3) * 35}ms`,
          "--spark-color": colors[index % colors.length],
        } as CSSProperties & Record<
          "--spark-angle" | "--spark-distance" | "--spark-delay" | "--spark-color",
          string
        >;
        particle.style.cssText = [
          `--spark-angle:${style["--spark-angle"]}`,
          `--spark-distance:${style["--spark-distance"]}`,
          `--spark-delay:${style["--spark-delay"]}`,
          `--spark-color:${style["--spark-color"]}`,
        ].join(";");
        sparkle.appendChild(particle);
      }

      document.body.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 850);

      interactive.dataset.sparkClickReady = "true";
      window.setTimeout(() => {
        interactive.click();
      }, 320);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("click", handleClick, true);
      audio.pause();
    };
  }, []);

  return null;
}