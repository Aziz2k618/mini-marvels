import { useEffect, useRef } from "react";

/** Shares the Home paper-canvas parallax with other storefront pages. */
export default function useMmScrollParallax() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      canvas.style.setProperty("--mm-scroll-y", "0px");
      return undefined;
    }

    let frameId = 0;
    const updateParallax = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * 0.018, 28);
        canvas.style.setProperty("--mm-scroll-y", `${offset.toFixed(2)}px`);
        frameId = 0;
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateParallax);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return canvasRef;
}
