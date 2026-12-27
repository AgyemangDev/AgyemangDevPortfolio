import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { goTo } from "../../lib/scroll";
import { LANG_NAMES, LANGS, pathFor } from "../../lib/seo";
import { usePortfolio } from "./PortfolioContext";
import { EASE } from "./Reveal";

const SECTIONS = ["about", "people", "timeline", "skills", "projects", "testimonials", "contact"] as const;

export function Navbar() {
  const { t, lang, setLang } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-40% 0px -55% 0px",
    });
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-white">
        {t.nav.skip}
      </a>
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2 transition duration-500 ${
          scrolled || open ? "glass-strong" : "border border-transparent"
        }`}
      >
        <a href="#hero" onClick={(e) => go(e, "hero")} className="font-display text-lg font-bold tracking-tight">
          AgyemangDev
        </a>
        <div className="hidden items-center lg:flex">
          {SECTIONS.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              onClick={(e) => go(e, s)}
              aria-current={active === s ? "location" : undefined}
              className="relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium"
            >
              {active === s && (
                <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 260, damping: 32 }} className="absolute inset-0 rounded-full bg-amber" />
              )}
              <span className="relative">{t.nav[s]}</span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full bg-white/80 p-1 text-sm font-semibold">
            {LANGS.map((l) => (
              <a
                key={l}
                href={pathFor(l)}
                hrefLang={l}
                onClick={(e) => {
                  e.preventDefault();
                  setLang(l);
                }}
                aria-current={lang === l ? "true" : undefined}
                aria-label={LANG_NAMES[l]}
                className={`grid min-h-9 place-items-center rounded-full px-2.5 transition sm:px-3 ${lang === l ? "bg-foreground text-white" : ""}`}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button
            className="min-h-11 rounded-full bg-white/80 px-4 text-sm font-semibold lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {t.nav.menu}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-x-3 top-full mt-2 origin-top rounded-3xl bg-white p-4 shadow-xl lg:hidden"
          >
            {SECTIONS.map((s) => (
              <a key={s} href={`#${s}`} onClick={(e) => go(e, s)} className="block rounded-2xl px-4 py-3 font-display text-xl font-semibold active:bg-amber/40">
                {t.nav[s]}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
