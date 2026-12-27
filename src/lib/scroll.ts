import Lenis from "lenis";

// One smooth-scroll instance for the whole page. Native scrolling is kept for touch and reduced motion.
let lenis: Lenis | null = null;
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function startSmoothScroll() {
  if (reducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.09 });
  let raf = requestAnimationFrame(function loop(t) {
    lenis?.raf(t);
    raf = requestAnimationFrame(loop);
  });
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(id === "hero" ? 0 : el, { duration: 1.3, offset: -24 });
  else el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}

// Stop leftover scroll momentum while something on the page is being dragged.
export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

export const lockScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
};
export const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  lenis?.start();
};
