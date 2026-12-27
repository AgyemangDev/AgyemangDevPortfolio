import { lazy, Suspense } from "react";
import { usePortfolio } from "./PortfolioContext";
import { SectionTitle } from "./About";
import { Reveal } from "./Reveal";
import { SkillTile } from "./SkillTile";

// three.js is heavy: keep it out of the initial bundle.
const SkillsCube = lazy(() => import("./SkillsCube"));
export function Skills() {
  const { t, lang } = usePortfolio();
  return (
    <section id="skills" className="relative px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle sub={t.skills.subtitle}>{t.skills.title}</SectionTitle>
        <div className="mt-12 min-h-[24rem]">
          <Suspense fallback={null}>
            <SkillsCube lang={lang} />
          </Suspense>
        </div>
        <Reveal className="mt-14">
          <h3 className="text-2xl font-bold sm:text-3xl">{t.skills.softLabel}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.skills.soft.map((name) => (
              <li key={name}>
                <SkillTile name={name} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
