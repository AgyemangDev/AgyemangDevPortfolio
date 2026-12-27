import type { Lang } from "./portfolio-content";

/** Change this one line (and public/robots.txt) if the site moves to its own domain. */
export const SITE = "https://agyemangdev-portfolio.vercel.app";

export const LANGS = ["en", "fr"] as const satisfies readonly Lang[];
export const LANG_NAMES: Record<Lang, string> = { en: "English", fr: "Français" };
export const pathFor = (lang: Lang) => (lang === "en" ? "/" : `/${lang}`);
export const langFromPath = (path: string): Lang => LANGS.find((l) => l !== "en" && path.split("/")[1] === l) ?? "en";

// What people see in Google results. Titles stay under about 60 characters, descriptions under about 160.
export const SEO: Record<Lang, { locale: string; title: string; description: string; imageAlt: string }> = {
  en: {
    locale: "en_GB",
    title: "Gyamfi Nana Agyemang | Full-Stack & AI Developer, Lille",
    description:
      "Full-stack developer in Lille, France. AI-powered systems, websites and mobile apps used by 7,000+ people. Open to France, Germany and Switzerland.",
    imageAlt: "Gyamfi Nana Agyemang, full-stack and AI developer in Lille",
  },
  fr: {
    locale: "fr_FR",
    title: "Gyamfi Nana Agyemang | Développeur full-stack et IA, Lille",
    description:
      "Développeur full-stack à Lille : systèmes avec IA, sites web et applications mobiles utilisés par plus de 7 000 personnes. France et Suisse.",
    imageAlt: "Gyamfi Nana Agyemang, développeur full-stack et IA à Lille",
  },
};
