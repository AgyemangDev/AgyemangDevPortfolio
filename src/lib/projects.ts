import allshares from "../assets/images/allshares.jpg";
import lotnisMobile from "../assets/images/lotnis_mobile.jpg";
import lotnisWeb from "../assets/images/lotnis_web.jpg";
import hostelhubbMobile from "../assets/images/hostelhubb_mobile.jpg";
import hostelhubbWeb from "../assets/images/hostelhubb_site.jpg";
import ghafraMobile from "../assets/images/ghafra_mobile.jpg";
import ghafraWeb from "../assets/images/ghafra_site.jpg";
import tiinatii from "../assets/images/tiinatii_web.jpg";
import knustAttendance from "../assets/images/knust_attendance.jpg";
import apiMock from "../assets/images/api_mock_builder.jpg";
import kce from "../assets/images/kce_site.jpg";
import nextgen from "../assets/images/nextgen_site.jpg";
import quantum from "../assets/images/quantum_mechanics.jpg";

// Written for a first reader who does not code: short sentences, everyday words, numbers first.
// Where the numbers come from: the owner's GitHub profile and CV, the App Store and Google Play pages,
// the companies' own websites, and the project code. Update them here when they change.
type Text = {
  /** Where the project stands, or what my place in it is. */
  status: string;
  what: string;
  did: string;
  /** [number, what it means] */
  stats?: readonly (readonly [string, string])[];
};
export type Project = {
  id: string;
  title: string;
  /** Background of the large panel. */
  tint?: string;
  app?: string;
  web?: string;
  links: { site?: string; ios?: string; android?: string; code?: string };
  /** Most important first. */
  tech: readonly string[];
  en: Text;
  fr: Text;
};

/** Large panels. */
export const FEATURED: Project[] = [
  {
    id: "allshares",
    title: "Allshares",
    tint: "#e3eefb",
    web: allshares,
    links: { site: "https://www.allshares.com/" },
    tech: ["Nx", "NestJS", "Google Cloud", "React", "TypeScript"],
    en: {
      status: "My apprenticeship, since September 2026",
      what: "One platform where companies give their employees a share in the business and manage it.",
      did: "I joined an established team and contribute to its features. I learn from some of the best in the industry, and I have improved how I communicate with team members and stakeholders.",
      stats: [["1,500+", "companies served by Allshares"], ["110+", "countries"], ["2026", "the year I joined"]],
    },
    fr: {
      status: "Mon alternance, depuis septembre 2026",
      what: "Une plateforme où les entreprises donnent des actions à leurs salariés et gèrent tout au même endroit.",
      did: "J'ai rejoint une équipe déjà en place et je contribue à ses fonctionnalités. J'apprends auprès des meilleurs du secteur, et j'ai amélioré ma communication avec l'équipe et les parties prenantes.",
      stats: [["1 500+", "entreprises clientes d'Allshares"], ["110+", "pays"], ["2026", "l'année de mon arrivée"]],
    },
  },
  {
    id: "lotnis",
    title: "Lotnis",
    tint: "#f6f0e4",
    app: lotnisMobile,
    web: lotnisWeb,
    links: { site: "https://webapp-nine-lac-40.vercel.app/" },
    tech: ["React Native", "React", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Paystack", "Google Maps", "Expo", "Express", "Vite", "Tailwind", "Framer Motion", "MapLibre", "React Router", "Recharts", "Zod", "Resend", "JWT", "WebSockets", "QR codes", "Vercel"],
    en: {
      status: "Lead developer. Website online, app coming soon",
      what: "One place to find and book places, events, activities and services in Ghana.",
      did: "I lead the website, the app and the system behind them: bookings, deposits, fees, refunds and payments to hosts.",
      stats: [["4 in 1", "places, events, activities, services"], ["5", "cities, from Accra to Tamale"], ["100%", "of the price shown before paying"]],
    },
    fr: {
      status: "Développeur principal. Site en ligne, appli bientôt",
      what: "Un seul endroit pour trouver et réserver des lieux, des événements, des activités et des services au Ghana.",
      did: "Je dirige le site, l'application et le système derrière : réservations, cautions, frais, remboursements et paiements aux hôtes.",
      stats: [["4 en 1", "lieux, événements, activités, services"], ["5", "villes, d'Accra à Tamale"], ["100 %", "du prix affiché avant de payer"]],
    },
  },
  {
    id: "hostelhubb",
    title: "HostelHubb",
    tint: "#e2f5f3",
    app: hostelhubbMobile,
    web: hostelhubbWeb,
    links: {
      ios: "https://apps.apple.com/us/app/hostelhubb/id6738483533",
      android: "https://play.google.com/store/apps/details?id=com.Hostelhubb.Hostelhubb",
      site: "https://hostelhubb.com",
    },
    tech: ["React Native", "Next.js", "TypeScript", "Node.js", "Firebase", "Supabase", "Paystack", "Google Maps", "Expo", "React", "JavaScript", "Express", "Tailwind", "Framer Motion", "FFmpeg", "Lottie", "Mailgun", "Resend", "Zod", "Jest", "Docker", "Vercel"],
    en: {
      status: "Co-founder. App available now",
      what: "Students in Ghana find and book a room, store their things and book a ride home, in one app.",
      did: "I took it from an idea to both app stores. Putting an update online now takes 15 minutes instead of 2 hours.",
      stats: [["7,000+", "users, up from 500"], ["4.6 / 5", "on the App Store"], ["1.8 s", "to load, down from 4.2"]],
    },
    fr: {
      status: "Cofondateur. Application disponible",
      what: "Les étudiants au Ghana réservent une chambre, stockent leurs affaires et organisent leur trajet, dans une seule application.",
      did: "Je l'ai menée de l'idée aux deux stores. Mettre une mise à jour en ligne prend maintenant 15 minutes au lieu de 2 heures.",
      stats: [["7 000+", "utilisateurs, contre 500 au début"], ["4,6 / 5", "sur l'App Store"], ["1,8 s", "de chargement, contre 4,2"]],
    },
  },
  {
    id: "ghafra",
    title: "Ghafra",
    tint: "#e8f5e4",
    app: ghafraMobile,
    web: ghafraWeb,
    links: {
      ios: "https://apps.apple.com/us/app/ghafra/id6761885599",
      android: "https://play.google.com/store/apps/details?id=com.ghafra.ghafra",
      site: "https://www.ghafra.com",
    },
    tech: ["React Native", "Next.js", "TypeScript", "Node.js", "Supabase", "Stripe", "Groq AI", "Speech-to-Text", "Text-to-Speech", "Expo", "React", "Express", "PostgreSQL", "Firebase", "Vite", "Tailwind", "Radix UI", "React Hook Form", "Recharts", "Zod", "Resend", "Decap CMS", "Vitest", "Vercel", "Render"],
    en: {
      status: "Lead developer. App available now",
      what: "The system that keeps Ghanaians in France together: membership, payments, housing, jobs, meetings and help with French. It is officially registered in France and recognised by the Ghanaian authorities.",
      did: "I led the app and the system behind it, from payments to the AI French teacher. I mentored junior developers and guided them to build features that work in the product.",
      stats: [["−70%", "admin work, about"], ["100+", "active members"], ["6", "services in one app"]],
    },
    fr: {
      status: "Développeur principal. Application disponible",
      what: "Le système qui rassemble les Ghanéens de France : adhésion, paiements, logement, emplois, réunions et aide en français. Il est officiellement enregistré en France et reconnu par les autorités ghanéennes.",
      did: "J'ai dirigé l'application et le système derrière, des paiements au professeur de français par IA. J'ai encadré des développeurs juniors et je les ai guidés pour créer des fonctionnalités réalisables.",
      stats: [["−70 %", "de travail administratif, environ"], ["100+", "membres actifs"], ["6", "services dans une seule application"]],
    },
  },
  {
    id: "tiinatii",
    title: "Tiinatii",
    tint: "#f8ebe2",
    web: tiinatii,
    links: { site: "https://tiinatii.io" },
    tech: ["React", "Next.js", "React Native", "NestJS", "PostgreSQL", "Nx", "TypeScript", "Docker", "Expo", "JWT", "Git"],
    en: {
      status: "Internship in Belgium. Website online",
      what: "A website and an app to publish events about African cultures and sell tickets for them.",
      did: "I built event features from the screen to the database, and took part in planning and code reviews.",
      stats: [["10,000+", "people reached by my features"], ["2", "products: website and app"], ["1", "shared code base for both sides"]],
    },
    fr: {
      status: "Stage en Belgique. Site en ligne",
      what: "Un site et une application pour publier des événements autour des cultures africaines et vendre des billets.",
      did: "J'ai créé des fonctionnalités pour les événements, de l'écran à la base de données, et participé à la planification et aux revues de code.",
      stats: [["10 000+", "personnes touchées par mon travail"], ["2", "produits : site et application"], ["1", "base de code commune"]],
    },
  },
  {
    id: "knust-attendance",
    title: "KNUST Attendance",
    tint: "#fdeceb",
    app: knustAttendance,
    links: {
      ios: "https://apps.apple.com/us/app/knust-attendance/id6741420471",
      android: "https://play.google.com/store/apps/details?id=com.elinilesolutions.attendance_knust&hl=en",
    },
    tech: ["React Native", "Expo", "Next.js", "TypeScript", "Node.js", "Supabase", "Firebase", "Google Maps", "Appwrite", "Mapbox", "GitHub Actions"],
    en: {
      status: "App available now",
      what: "Students check in to class with their phone. It replaces the paper list.",
      did: "I built the location check, the phone check, the attendance history and the notifications, so nobody can sign in for a friend.",
      stats: [["−40%", "attendance errors"], ["70 m", "from the class, or no check-in"], ["1,000+", "downloads on Google Play"]],
    },
    fr: {
      status: "Application disponible",
      what: "Les étudiants pointent en cours avec leur téléphone. Fini la feuille papier.",
      did: "J'ai créé le contrôle du lieu, le contrôle du téléphone, l'historique et les notifications, pour éviter de signer pour un ami.",
      stats: [["−40 %", "d'erreurs de présence"], ["70 m", "de la salle au maximum pour pointer"], ["1 000+", "téléchargements sur Google Play"]],
    },
  },
];

/** Compact list under the panels. */
export const MORE: Project[] = [
  {
    id: "api-mock-builder",
    title: "API Mock Builder",
    web: apiMock,
    links: { site: "https://api-mocker-api.vercel.app", code: "https://github.com/AgyemangDev/api-mocker" },
    tech: ["Nx", "NestJS", "React", "TypeScript", "Prisma", "PostgreSQL", "React Query", "JWT", "Tailwind", "Vite", "Vitest", "Playwright", "Render", "Vercel"],
    en: {
      status: "Free and open to everyone",
      what: "A tool that lets a team test its screens before the real system is ready, so nobody has to wait.",
      did: "I designed and built all of it, with the same main tools I use at Allshares.",
    },
    fr: {
      status: "Gratuit et ouvert à tous",
      what: "Un outil qui permet à une équipe de tester ses écrans avant que le vrai système soit prêt. Personne n'attend.",
      did: "J'ai tout conçu et développé, avec les mêmes outils principaux que chez Allshares.",
    },
  },
  {
    id: "kce",
    title: "KCE Church",
    web: kce,
    links: { site: "https://kceonline.org" },
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase", "Cloudinary", "YouTube API", "Paystack", "Framer Motion", "React Hook Form", "EmailJS", "Vercel"],
    en: {
      status: "Website online",
      what: "Sermons, live video, a shop and online giving for a church in Kumasi, Ghana.",
      did: "I built the website with a small team. Every sermon and live service is now in one place.",
    },
    fr: {
      status: "Site en ligne",
      what: "Sermons, vidéos en direct, boutique et dons en ligne pour une église à Kumasi, au Ghana.",
      did: "J'ai créé le site avec une petite équipe. Tous les sermons et les directs sont maintenant au même endroit.",
    },
  },
  {
    id: "nextgen",
    title: "NextGen Transport",
    web: nextgen,
    links: { site: "https://nextgentransportsite.vercel.app/" },
    tech: ["React", "JavaScript", "Vite", "Tailwind", "Firebase", "Paystack", "React Router", "EmailJS", "Vercel"],
    en: {
      status: "Website online",
      what: "Students book a bus between their campus and home, pay online and get their ticket by email.",
      did: "I designed and built it. Booking a seat no longer means standing in a queue.",
    },
    fr: {
      status: "Site en ligne",
      what: "Les étudiants réservent un bus entre leur campus et chez eux, paient en ligne et reçoivent leur billet par email.",
      did: "Je l'ai conçu et développé. Plus besoin de faire la queue pour réserver une place.",
    },
  },
  {
    id: "quantum",
    title: "Quantum Mechanics Toolkit",
    web: quantum,
    links: { code: "https://github.com/AgyemangDev/quantum_physics" },
    tech: ["Python", "FastAPI", "NumPy", "SciPy", "Matplotlib", "Pydantic", "Next.js", "React", "TypeScript", "Three.js", "Recharts", "KaTeX", "Tailwind"],
    en: {
      status: "Science project at Junia",
      what: "A learning tool that turns difficult physics into pictures that move.",
      did: "I built the calculations and the website, with automatic tests to check that the results are right.",
    },
    fr: {
      status: "Projet scientifique à Junia",
      what: "Un outil pédagogique qui transforme une physique difficile en images animées.",
      did: "J'ai créé les calculs et le site, avec des tests automatiques pour vérifier les résultats.",
    },
  },
];
