import { useState, type FormEvent } from "react";
import { EMAIL, mailto, SOCIALS } from "../../lib/links";
import { usePortfolio } from "./PortfolioContext";
import { SectionTitle } from "./About";
import { Reveal } from "./Reveal";

const field =
  "mt-2 w-full rounded-2xl border-2 border-white bg-white/85 px-4 py-3 font-normal outline-none transition hover:border-foreground/40 focus:border-foreground focus:bg-white";
const link = "inline-flex min-h-11 items-center font-semibold underline-offset-4 transition decoration-amber decoration-[3px] hover:underline";

export function Contact() {
  const { t } = usePortfolio();
  const c = t.contact;
  const [opened, setOpened] = useState(false);

  // There is no server behind this site, so the finished message is handed to the visitor's email app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    window.location.href = mailto(`${c.subject} ${get("name")}`, `${get("message")}\n\n${get("name")}\n${get("email")}`);
    setOpened(true);
  };

  return (
    <section id="contact" className="relative px-4 pb-8 pt-20 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-3xl">
        <SectionTitle sub={c.subtitle}>{c.title}</SectionTitle>
        <Reveal className="mt-12">
          <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="font-semibold">
                {c.name}
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="font-semibold">
                {c.email}
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
            </div>
            <label className="mt-5 block font-semibold">
              {c.message}
              <textarea name="message" required rows={5} className={`${field} resize-y`} />
            </label>
            <button
              type="submit"
              className="mt-6 rounded-full bg-amber text-foreground shadow-[0_14px_30px_-12px_rgba(190,110,0,0.75)] px-7 py-3.5 font-semibold transition hover:-translate-y-0.5"
            >
              {c.send}
            </button>
            <p role="status" className={opened ? "mt-4" : ""}>
              {opened && `${c.opened} ${EMAIL}`}
            </p>
          </form>
        </Reveal>
        <footer className="mt-20 text-center">
          <p className="font-display text-xl font-semibold">{t.footer.statement}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-7">
            <a href={SOCIALS.linkedin} target="_blank" rel="me noopener noreferrer" className={link}>LinkedIn</a>
            <a href={SOCIALS.github} target="_blank" rel="me noopener noreferrer" className={link}>GitHub</a>
            <a href={SOCIALS.x} target="_blank" rel="me noopener noreferrer" className={link}>X</a>
            <a href={`mailto:${EMAIL}`} className={link}>Email</a>
          </div>
          <p className="mt-4 text-sm">
            © {new Date().getFullYear()} {t.hero.name}
          </p>
        </footer>
      </div>
    </section>
  );
}
