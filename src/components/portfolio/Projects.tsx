import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FEATURED, MORE, type Project } from "../../lib/projects";
import { SectionTitle } from "./About";
import { usePortfolio } from "./PortfolioContext";
import { EASE, Reveal } from "./Reveal";
import { ToolChip } from "./ToolChip";

const cover = (p: Project) => (p.app ?? p.web) as string;

export function Projects() {
  const { t } = usePortfolio();
  const stack = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });
  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle sub={t.projects.subtitle}>{t.projects.title}</SectionTitle>
        <ul ref={stack} className="mt-12 space-y-6 sm:space-y-10">
          {FEATURED.map((p, i) => (
            <Panel key={p.id} project={p} index={i} progress={scrollYProgress} />
          ))}
        </ul>
        <MoreProjects />
      </div>
    </section>
  );
}

/** Large panel. It stops under the menu while the next one slides over it. */
function Panel({ project: p, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  const { t, lang } = usePortfolio();
  const still = useReducedMotion();
  const last = FEATURED.length - 1;
  const scale = useTransform(progress, [index / last, 1], [1, 1 - (last - index) * 0.03]);
  const text = p[lang];
  const ref = useRef<HTMLLIElement>(null);
  const [top, setTop] = useState(88 + index * 12);
  // A panel taller than the screen stops only once its last line is visible, so nothing in it is ever covered.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setTop(Math.min(88 + index * 12, window.innerHeight - el.offsetHeight - 16));
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [index]);
  return (
    <li ref={ref} className="sticky" style={{ top }}>
      <motion.article
        style={{ backgroundColor: p.tint, scale: still || index === last ? 1 : scale }}
        className="grid origin-top gap-6 rounded-[2rem] border border-white p-4 shadow-[0_-14px_50px_-22px_rgba(11,55,120,0.55)] sm:p-6 lg:min-h-[35rem] lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10 lg:p-8"
      >
        <Shots project={p} />
        <div className="px-2 pb-3 lg:px-0 lg:pb-0">
          <p className="w-fit rounded-2xl bg-amber px-3 py-1 text-sm font-semibold">{text.status}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h3>
          <p className="mt-3 leading-relaxed sm:text-lg">{text.what}</p>
          {text.stats && (
            <ul className="mt-5 grid grid-cols-3 gap-2">
              {text.stats.map(([value, label]) => (
                <li key={label} className="min-w-0 rounded-2xl bg-white/75 p-2.5 sm:p-3">
                  <span className="block whitespace-nowrap font-display text-base font-bold tracking-tight min-[400px]:text-xl sm:text-2xl">{value}</span>
                  <span className="mt-0.5 block hyphens-auto break-words text-xs leading-snug sm:text-sm">{label}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 leading-relaxed">
            <strong>{t.projects.role}:</strong> {text.did}
          </p>
          <Tools tech={p.tech} />
          <Links project={p} />
        </div>
      </motion.article>
    </li>
  );
}

/** Project picture. When there is an app and a website, two buttons switch between them. */
function Shots({ project: p }: { project: Project }) {
  const { t } = usePortfolio();
  const shots = [
    { label: t.projects.app, src: p.app },
    { label: t.projects.website, src: p.web },
  ].filter((s) => s.src);
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-28px_rgba(11,37,69,0.6)]">
        {shots.map((s, n) => (
          <img
            key={s.src}
            src={s.src}
            alt={n === i ? `${p.title}: ${s.label}` : ""}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 size-full object-cover object-top transition duration-700 ease-out ${n === i ? "" : "scale-105 opacity-0"}`}
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="mx-auto mt-4 flex w-fit rounded-full bg-white p-1">
          {shots.map((s, n) => (
            <button
              key={s.label}
              onClick={() => setI(n)}
              aria-pressed={n === i}
              className={`min-h-10 rounded-full px-5 text-sm font-semibold transition ${n === i ? "bg-foreground text-white" : "hover:bg-blue-50"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const FIRST_TOOLS = 7;

function Tools({ tech }: { tech: readonly string[] }) {
  const { t } = usePortfolio();
  const [all, setAll] = useState(false);
  const hidden = tech.length - FIRST_TOOLS;
  return (
    <ul aria-label={t.projects.stack} className="mt-5 flex flex-wrap gap-2">
      {(all ? tech : tech.slice(0, FIRST_TOOLS)).map((x) => (
        <ToolChip key={x} name={x} />
      ))}
      {hidden > 0 && (
        <li>
          <button onClick={() => setAll(!all)} aria-expanded={all} className="rounded-full bg-amber px-3 py-1.5 text-sm font-semibold">
            {all ? t.projects.lessTools : `+${hidden} ${t.projects.moreTools}`}
          </button>
        </li>
      )}
    </ul>
  );
}

function Links({ project: p }: { project: Project }) {
  const { t } = usePortfolio();
  const links = [
    { href: p.links.ios, label: "App Store" },
    { href: p.links.android, label: "Google Play" },
    { href: p.links.site, label: t.projects.visit },
    { href: p.links.code, label: t.projects.code },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-2.5">
      {links.map((l, i) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label}: ${p.title}`}
          className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition hover:-translate-y-0.5 ${i ? "bg-white" : "bg-foreground text-white"}`}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

/** Smaller projects: open one to read about it. On large screens its picture shows beside the list. */
function MoreProjects() {
  const { t, lang } = usePortfolio();
  const [open, setOpen] = useState(0);
  const current = MORE[open];
  return (
    <Reveal className="mt-20 sm:mt-28">
      <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.projects.more}</h3>
      <div className="glass mt-7 grid gap-10 rounded-[2rem] p-4 sm:p-8 lg:grid-cols-2 lg:items-center">
        <ul className="divide-y divide-foreground/15 lg:min-h-[31rem]">
          {MORE.map((p, i) => {
            const isOpen = i === open;
            return (
              <li key={p.id}>
                <button
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  aria-controls={`more-${p.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span>
                    <span className="block font-display text-2xl font-bold tracking-tight">{p.title}</span>
                    <span className="mt-0.5 block text-sm">{p[lang].status}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-2xl leading-none transition duration-500 ${isOpen ? "rotate-45 bg-amber" : "bg-white"}`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`more-${p.id}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <img src={cover(p)} alt={p.title} loading="lazy" decoding="async" className="mb-4 aspect-[16/9] w-full rounded-2xl object-cover object-top lg:hidden" />
                    <p className="leading-relaxed">
                      {p[lang].what} {p[lang].did}
                    </p>
                    <Tools tech={p.tech} />
                    <Links project={p} />
                    <div className="h-6" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div aria-hidden className="relative hidden aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-28px_rgba(11,37,69,0.6)] lg:block">
          <AnimatePresence initial={false}>
            <motion.img
              key={current.id}
              src={cover(current)}
              alt=""
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-0 size-full object-cover object-top"
            />
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}
