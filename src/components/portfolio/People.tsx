import { usePortfolio } from "./PortfolioContext";
import { SectionTitle } from "./About";
import { Reveal } from "./Reveal";

export function People() {
  const { t } = usePortfolio();
  return (
    <section id="people" className="relative px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle sub={t.human.text}>{t.human.title}</SectionTitle>
        <Reveal className="mt-12">
          <ul className="glass grid gap-x-10 gap-y-8 rounded-3xl p-7 sm:p-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {t.human.points.map((p) => (
              <li key={p.title} className="flex flex-col">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="mb-4 mt-3 leading-relaxed">{p.text}</p>
                <p className="mt-auto border-l-4 border-amber pl-4 font-semibold leading-relaxed">{p.example}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
