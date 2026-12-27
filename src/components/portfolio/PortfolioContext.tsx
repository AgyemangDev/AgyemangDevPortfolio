import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { content, type Lang } from "../../lib/portfolio-content";
import { langFromPath, pathFor, SEO } from "../../lib/seo";
type Theme = "dark" | "light";
interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
    t: (typeof content)[Lang];
}
const PortfolioCtx = createContext<Ctx | null>(null);
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [lang, show] = useState<Lang>(() => langFromPath(window.location.pathname));
  // Each language has its own address, so it can be shared and found in search.
  const setLang = (l: Lang) => {
    window.history.pushState(null, "", pathFor(l) + window.location.hash);
    show(l);
  };
  useEffect(() => {
    const onBack = () => show(langFromPath(window.location.pathname));
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = SEO[lang].title;
  }, [lang]);

  const t = content[lang];
  return (
    <PortfolioCtx.Provider value={{ lang, setLang, theme, setTheme, t }}>
      {children}
    </PortfolioCtx.Provider>
  );
}
export function usePortfolio() {
  const ctx = useContext(PortfolioCtx);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
