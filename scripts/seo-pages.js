import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Which page Google should offer in which country. German-speaking countries get the English page.
const REGIONS = { en: ["en", "en-DE", "en-CH", "en-AT"], fr: ["fr", "fr-FR", "fr-CH", "fr-BE"] };

/**
 * After the build, writes one complete HTML page per language (/, /fr) and the sitemap.
 * Search engines and visitors on slow connections get the full text at once; React then takes over.
 * The text comes from src/lib, so it always matches the page.
 */
export default function seoPages() {
  let outDir, root;
  return {
    name: "seo-pages",
    apply: "build",
    configResolved(c) {
      root = c.root;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    async closeBundle() {
      const server = await createServer({ root, configFile: false, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false } });
      try {
        const [{ content }, { FEATURED, MORE }, { reviews }, { EMAIL, SOCIALS }, seo] = await Promise.all(
          ["portfolio-content", "projects", "reviews", "links", "seo"].map((f) => server.ssrLoadModule(`/src/lib/${f}.ts`)),
        );
        const { SITE, SEO, LANGS, LANG_NAMES, pathFor } = seo;
        const url = (l) => SITE + pathFor(l);
        const alternates = [...LANGS.flatMap((l) => REGIONS[l].map((r) => [r, url(l)])), ["x-default", url("en")]];
        const today = new Date().toISOString().slice(0, 10);
        const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

        const head = (l) => {
          const s = SEO[l];
          const image = `${SITE}/og-${l}.png`;
          const person = { "@id": `${SITE}/#person` };
          const graph = [
            {
              "@type": "Person",
              ...person,
              name: content[l].hero.name,
              alternateName: ["AgyemangDev", "Agyemang Nana Gyamfi"],
              url: SITE + "/",
              image,
              description: s.description,
              jobTitle: "Full-Stack Developer",
              worksFor: { "@type": "Organization", name: "Allshares", url: "https://www.allshares.com/" },
              email: `mailto:${EMAIL}`,
              nationality: { "@type": "Country", name: "Ghana" },
              address: { "@type": "PostalAddress", addressLocality: "Lille", addressRegion: "Hauts-de-France", addressCountry: "FR" },
              knowsLanguage: ["en", "fr"],
              knowsAbout: [...new Set([...content[l].hero.roles, ...FEATURED.flatMap((p) => p.tech)])],
              alumniOf: [
                { "@type": "CollegeOrUniversity", name: "Junia ISEN", url: "https://www.junia.com/" },
                { "@type": "CollegeOrUniversity", name: "Kwame Nkrumah University of Science and Technology (KNUST)", url: "https://www.knust.edu.gh/" },
              ],
              award: ["Programmer of the Year, KNUST Computer Science Society", "Most Innovative Student, KNUST Computer Science Society", "Erasmus+ scholarship"],
              sameAs: [SOCIALS.linkedin, SOCIALS.github, SOCIALS.x, "https://www.tiktok.com/@agyemangdev"],
            },
            { "@type": "ProfilePage", "@id": url(l), url: url(l), name: s.title, description: s.description, inLanguage: l, dateModified: today, mainEntity: person, isPartOf: { "@id": `${SITE}/#website` } },
            { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE + "/", name: "AgyemangDev", inLanguage: [...LANGS], publisher: person },
            {
              "@type": "ItemList",
              name: content[l].projects.title,
              itemListElement: [...FEATURED, ...MORE].map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: { "@type": "CreativeWork", name: p.title, description: p[l].what, ...((p.links.site ?? p.links.code) && { url: p.links.site ?? p.links.code }), contributor: person },
              })),
            },
          ];
          return `<title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.description)}" />
    <link rel="canonical" href="${url(l)}" />
    ${alternates.map(([r, u]) => `<link rel="alternate" hreflang="${r}" href="${u}" />`).join("\n    ")}
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="AgyemangDev" />
    <meta property="og:url" content="${url(l)}" />
    <meta property="og:title" content="${esc(s.title)}" />
    <meta property="og:description" content="${esc(s.description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(s.imageAlt)}" />
    <meta property="og:locale" content="${s.locale}" />
    ${LANGS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${SEO[x].locale}" />`).join("\n    ")}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@agyemanggyamfi_" />
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
        };

        const body = (l) => {
          const t = content[l];
          const li = (items, f) => `<ul>${items.map((x) => `<li>${f(x)}</li>`).join("")}</ul>`;
          const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
          const project = (p) => {
            const x = p[l];
            const links = [[p.links.site, t.projects.visit], [p.links.ios, "App Store"], [p.links.android, "Google Play"], [p.links.code, "GitHub"]].filter(([h]) => h);
            return `<article><h3>${esc(p.title)}</h3><p>${esc(x.status)}</p><p>${esc(x.what)} ${esc(x.did)}</p>${x.stats ? li(x.stats, ([v, d]) => `<strong>${esc(v)}</strong> ${esc(d)}`) : ""}<p>${esc(t.projects.stack)}: ${esc(p.tech.join(", "))}</p><p>${links.map(([h, d]) => link(h, `${p.title}: ${d}`)).join(" ")}</p></article>`;
          };
          return `<div style="font-family:Inter,system-ui,sans-serif;line-height:1.6;max-width:46rem;margin:0 auto;padding:6rem 1.5rem">
<nav>${LANGS.map((x) => `<a href="${pathFor(x)}" hreflang="${x}" lang="${x}">${LANG_NAMES[x]}</a>`).join(" · ")}</nav>
<main><h1>${esc(t.hero.name)}</h1><p>${esc(t.hero.currently)}</p><p>${esc(t.hero.pitch)} ${esc(t.hero.tagline)}</p>
${li(t.hero.proof, (p) => `<strong>${esc(p.value)}</strong> ${esc(p.label)}`)}
<h2>${esc(t.about.title)}</h2><p>${esc(t.about.bio)}</p><p>${esc(t.about.bio2)}</p>
<h2>${esc(t.human.title)}</h2>${li(t.human.points, (p) => `<strong>${esc(p.title)}</strong>: ${esc(p.text)} ${esc(p.example)}`)}
<h2>${esc(t.timeline.title)}</h2>${li(t.timeline.items, (i) => `<strong>${esc(i.title)}, ${esc(i.org)}</strong> (${esc(i.year)}): ${esc(i.description)}`)}
<h2>${esc(t.projects.title)}</h2>${[...FEATURED, ...MORE].map(project).join("")}
<h2>${esc(t.testimonials.title)}</h2>${reviews.map((r) => `<blockquote lang="en"><p>${esc(r.quote)}</p><footer>${esc(r.name)}, ${esc(r.headline)}</footer></blockquote>`).join("")}
<h2>${esc(t.contact.title)}</h2><p>${esc(t.contact.subtitle)}</p><p>${link(`mailto:${EMAIL}`, EMAIL)} ${link(SOCIALS.linkedin, "LinkedIn")} ${link(SOCIALS.github, "GitHub")}</p></main></div>`;
        };

        for (const l of LANGS) {
          const page = template
            .replace('<html lang="en"', `<html lang="${l}"`)
            .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head(l))
            .replace('<div id="root"></div>', () => `<div id="root">${body(l)}</div>`);
          if (!page.includes('rel="canonical"') || !page.includes("<h1>")) throw new Error("seo-pages: the markers are missing from index.html");
          const file = path.join(outDir, l === "en" ? "" : l, "index.html");
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, page);
        }
        fs.writeFileSync(
          path.join(outDir, "sitemap.xml"),
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>\n    <loc>${url(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates.map(([r, u]) => `    <xhtml:link rel="alternate" hreflang="${r}" href="${u}" />`).join("\n")}\n  </url>`).join("\n")}
</urlset>
`,
        );
      } finally {
        await server.close();
      }
    },
  };
}
