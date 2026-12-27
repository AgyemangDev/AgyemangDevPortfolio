import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePortfolio } from "./PortfolioContext";
import { PhotoStack } from "./PhotoStack";
import { Reveal } from "./Reveal";
export function About() {
  const { t } = usePortfolio();
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle>{t.about.title}</SectionTitle>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <Reveal className="px-2 pt-2">
            <PhotoStack alt={t.hero.name} />
          </Reveal>
          <Reveal delay={0.12} className="glass self-center rounded-3xl p-7 sm:p-9">
            <p className="text-xl font-medium leading-relaxed">{t.about.bio}</p>
            <p className="mt-4 text-lg leading-relaxed">{t.about.bio2}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {t.about.stats.map((s) => (
                <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <div ref={ref}>
      <div className="font-display text-4xl font-bold tracking-tight">
        {n}
        {suffix}
      </div>
      <div className="mt-1 text-sm leading-snug">{label}</div>
    </div>
  );
}
export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">{children}</h2>
      {sub && <p className="mt-4 max-w-2xl text-lg sm:text-xl">{sub}</p>}
    </Reveal>
  );
}
