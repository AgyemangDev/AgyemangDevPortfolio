import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { goTo } from "../../lib/scroll";
import { mailto } from "../../lib/links";
import { usePortfolio } from "./PortfolioContext";
import { EASE } from "./Reveal";

export function Hero() {
  const { t } = usePortfolio();
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  // On the way out the hero sinks back into the clouds.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.85], [1, 0]);
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section ref={ref} id="hero" className="relative flex min-h-svh items-center px-4 pb-10 pt-24 sm:px-6">
      <motion.div style={still ? undefined : { y, opacity }} className="mx-auto w-full max-w-6xl">
        <motion.p
          {...rise(0.1)}
          className="mb-4 inline-flex items-center gap-2.5 glass rounded-full px-4 py-2 text-sm font-semibold"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
          </span>
          {t.hero.currently}
        </motion.p>
        <motion.p {...rise(0.18)} className="mb-3 text-lg font-medium">
          {t.hero.greeting}
        </motion.p>
        <h1 aria-label={t.hero.name} className="text-[3.4rem] font-bold leading-[0.9] tracking-tighter sm:text-7xl md:text-8xl lg:text-[min(7.5rem,14.5svh)]">
          {t.hero.name.split(" ").map((word, i) => (
            // Each word rises out of its own mask.
            <span key={word} aria-hidden className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] pr-[0.24em] align-top">
              <motion.span
                initial={{ y: "115%", rotate: 5 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1.25, delay: 0.25 + i * 0.12, ease: EASE }}
                className="inline-block origin-bottom-left pb-[0.12em] pr-[0.06em]"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div {...rise(0.65)}>
          <Roles roles={t.hero.roles} />
        </motion.div>
        <motion.div {...rise(0.78)} className="mt-3 max-w-3xl">
          <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{t.hero.pitch}</p>
          <p className="mt-3 text-lg leading-relaxed">{t.hero.tagline}</p>
        </motion.div>
        <motion.div {...rise(0.9)} className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={() => goTo("projects")}
            className="rounded-full bg-amber text-foreground shadow-[0_14px_30px_-12px_rgba(190,110,0,0.75)] px-7 py-3.5 font-semibold transition hover:-translate-y-0.5"
          >
            {t.hero.ctaPrimary}
          </button>
          <button onClick={() => goTo("contact")} className="glass rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">
            {t.hero.ctaSecondary}
          </button>
          <a href={mailto(t.resume.subject)} className="rounded-full px-4 py-3.5 font-semibold underline decoration-amber decoration-[3px] underline-offset-[6px] transition hover:decoration-foreground">
            {t.hero.ctaCv}
          </a>
        </motion.div>
        <motion.ul {...rise(1.05)} className="glass mt-8 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-6 rounded-3xl px-6 py-5 sm:grid-cols-4">
          {t.hero.proof.map((p) => (
            <li key={p.label}>
              <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{p.value}</div>
              <div className="mt-1 text-sm leading-snug">{p.label}</div>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}

/** Roles glide past one at a time. With reduced motion they are simply listed. */
function Roles({ roles }: { roles: readonly string[] }) {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, [still, roles]);
  return (
    <p className="relative mt-4 h-12 overflow-hidden font-display text-2xl font-bold sm:text-3xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={still ? "all" : roles[i]}
          aria-hidden
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute left-0 top-0 whitespace-nowrap rounded-xl bg-amber px-4 leading-[3rem]"
        >
          {still ? roles[0] : roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}
