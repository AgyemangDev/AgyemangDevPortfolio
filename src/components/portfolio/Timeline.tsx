import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePortfolio } from "./PortfolioContext";
import { SectionTitle } from "./About";
import { Reveal } from "./Reveal";
import { ToolChip } from "./ToolChip";

export function Timeline() {
  const { t } = usePortfolio();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <section id="timeline" className="relative px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle sub={t.timeline.subtitle}>{t.timeline.title}</SectionTitle>
        <div ref={ref} className="relative mt-16">
          <div aria-hidden className="absolute left-4 top-0 h-full w-1 -translate-x-1/2 rounded-full bg-white/70 md:left-1/2">
            <motion.div style={{ scaleY }} className="size-full origin-top rounded-full bg-amber" />
          </div>
          <ol className="space-y-8 md:-space-y-10">
            {t.timeline.items.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <li key={item.title + item.year} className="relative pl-11 md:grid md:grid-cols-2 md:pl-0">
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                    transition={{ type: "spring", stiffness: 200, damping: 16 }}
                    className="absolute left-4 top-7 -ml-2.5 size-5 rounded-full border-4 border-white bg-amber shadow-md md:left-1/2"
                  />
                  <Reveal x={left ? -60 : 60} className={left ? "md:col-start-1 md:mr-10" : "md:col-start-2 md:ml-10"}>
                    <div className="glass rounded-3xl p-6 transition duration-500 hover:-translate-y-1 sm:p-7">
                      <p className="w-fit rounded-full bg-amber px-3 py-1 text-sm font-semibold">{item.year}</p>
                      <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>
                      <p className="mt-0.5 font-semibold">{item.org}</p>
                      <p className="mt-3 leading-relaxed">{item.description}</p>
                      {"tools" in item && (
                        <ul aria-label={t.projects.stack} className="mt-4 flex flex-wrap gap-2">
                          {item.tools.map((x) => (
                            <ToolChip key={x} name={x} />
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
