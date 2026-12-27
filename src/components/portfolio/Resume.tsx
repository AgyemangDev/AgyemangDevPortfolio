import { mailto, SOCIALS } from "../../lib/links";
import { usePortfolio } from "./PortfolioContext";
import { Reveal } from "./Reveal";

// When cv-en.pdf and cv-fr.pdf exist, put them in /public and point the first button at them with `download`.
export function Resume() {
  const { t } = usePortfolio();
  const r = t.resume;
  return (
    <section id="resume" className="relative px-4 py-12 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start gap-8 rounded-3xl bg-[#0b2545] p-8 text-white sm:p-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold sm:text-5xl">{r.title}</h2>
            <p className="mt-4 text-lg leading-relaxed">{r.blurb}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 md:flex-col">
            <a href={mailto(r.subject)} className="rounded-full bg-amber px-7 py-3.5 text-center font-semibold text-foreground transition hover:-translate-y-0.5">
              {r.cta}
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-white/70 px-7 py-3 text-center font-semibold transition hover:-translate-y-0.5 hover:border-white">
              {r.linkedin}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
