import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";
import { SkillTile } from "./SkillTile";
import type { Lang } from "../../lib/portfolio-content";
import { usePortfolio } from "./PortfolioContext";
import { skillIcon } from "../../lib/skillIcons";
import { pauseScroll, resumeScroll } from "../../lib/scroll";

interface Skill {
  name: string;
}
interface Face {
  id: string;
  title: Record<Lang, string>;
  /** What the group means, for readers who do not write code. */
  plain: Record<Lang, string>;
  skills: Skill[];
}

// Order matches BoxGeometry material slots: +x, -x, +y, -y, +z, -z.
const FACES: Face[] = [
  {
    id: "frontend",
    title: { en: "Frontend", fr: "Frontend" },
    plain: { en: "What people see and click on a website.", fr: "Ce que l'on voit et ce sur quoi on clique sur un site." },
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Angular" },
      { name: "Vue" },
      { name: "Tailwind" },
      { name: "Bootstrap" },
      { name: "Material UI" },
      { name: "Framer Motion" },
      { name: "Three.js" },
    ],
  },
  {
    id: "languages",
    title: { en: "Languages", fr: "Langages" },
    plain: { en: "The languages I use to write software.", fr: "Les langages que j'utilise pour écrire des logiciels." },
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "Kotlin" },
      { name: "C++" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "mobile",
    title: { en: "Mobile", fr: "Mobile" },
    plain: { en: "Apps for iPhone and Android phones.", fr: "Les applications pour iPhone et Android." },
    skills: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "Android Studio" },
      { name: "Kotlin" },
      { name: "Firebase" },
      { name: "Paystack" },
      { name: "Figma" },
      { name: "TypeScript" },
      { name: "VS Code" },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend & Data", fr: "Backend & Données" },
    plain: { en: "What runs behind the screen: accounts, payments, saved information.", fr: "Ce qui tourne derrière l'écran : comptes, paiements, informations." },
    skills: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "Spring Boot" },
      { name: "Flask" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Supabase" },
      { name: "Appwrite" },
      { name: "GraphQL" },
    ],
  },
  {
    id: "devops",
    title: { en: "DevOps", fr: "DevOps" },
    plain: { en: "Putting a product online and keeping it running.", fr: "Mettre un produit en ligne et le garder en marche." },
    skills: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Nginx" },
      { name: "Linux" },
      { name: "Bash" },
      { name: "Vercel" },
      { name: "Render" },
    ],
  },
  {
    id: "ai",
    title: { en: "AI & Data", fr: "IA & Données" },
    plain: { en: "Tools that understand text, voice and numbers.", fr: "Des outils qui comprennent le texte, la voix et les chiffres." },
    skills: [
      { name: "OpenAI API" },
      { name: "Scikit-learn" },
      { name: "Pandas" },
      { name: "Prompt Eng." },
      { name: "Speech-to-Text" },
      { name: "Text-to-Speech" },
      { name: "BigQuery" },
      { name: "Machine Learning" },
      { name: "Data Analytics" },
    ],
  },
];

// Outward normal of each BoxGeometry face, same order as FACES.
const NORMALS = [
  new THREE.Vector3(1, 0, 0),
  new THREE.Vector3(-1, 0, 0),
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, -1, 0),
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(0, 0, -1),
];

// Resting angle: turned slightly so two other sides stay visible.
const TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, -0.32, 0));

const SIZE = 1024;
const AMBER = "#ffb020";

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(img);
    img.src = src;
  });
}

async function paintFace(face: Face, lang: Lang) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bg.addColorStop(0, "#ffffff");
  bg.addColorStop(1, "#d6e9ff");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);

  const glow = ctx.createRadialGradient(SIZE / 2, 0, 0, SIZE / 2, 0, SIZE * 0.8);
  glow.addColorStop(0, AMBER + "33");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, SIZE - 14, SIZE - 14);

  ctx.fillStyle = "#0b2545";
  ctx.textAlign = "center";
  ctx.font = '700 72px "Space Grotesk", Inter, sans-serif';
  ctx.fillText(face.title[lang], SIZE / 2, 130);

  const imgs = await Promise.all(face.skills.map((s) => loadImage(skillIcon(s.name) ?? "")));
  const cell = (SIZE - 110) / 3;
  face.skills.forEach((skill, i) => {
    const cx = 55 + (i % 3) * cell + cell / 2;
    const cy = 295 + Math.floor(i / 3) * 262;
    if (imgs[i].naturalWidth) ctx.drawImage(imgs[i], cx - 60, cy - 72, 120, 120);
    ctx.fillStyle = "#0b2545";
    ctx.font = "600 34px Inter, sans-serif";
    ctx.fillText(skill.name, cx, cy + 100, cell - 14);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export default function SkillsCube({ lang }: { lang: Lang }) {
  const mount = useRef<HTMLDivElement>(null);
  const focusRef = useRef<(i: number) => void>(() => {});
  const { t } = usePortfolio();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cursor = "grab";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 7.4);

    const cube = new THREE.Group();
    scene.add(cube);

    const geometry = new THREE.BoxGeometry(3, 3, 3);
    const materials = FACES.map(() => new THREE.MeshBasicMaterial({ color: 0xeaf4ff }));
    const box = new THREE.Mesh(geometry, materials);
    cube.add(box);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.9 }),
    );
    cube.add(edges);

    let disposed = false;
    const textures: THREE.Texture[] = [];
    (document.fonts?.ready ?? Promise.resolve()).then(() =>
      Promise.all(FACES.map((f) => paintFace(f, lang))).then((texs) => {
        if (disposed) return texs.forEach((t) => t.dispose());
        texs.forEach((t, i) => {
          textures.push(t);
          materials[i].map = t;
          materials[i].color.set(0xffffff);
          materials[i].needsUpdate = true;
        });
      }),
    );

    cube.quaternion.setFromEuler(new THREE.Euler(-0.35, 0.55, 0));

    // --- interaction state ---
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const vel = { x: 0, y: 0 };
    let target: THREE.Quaternion | null = null;
    let settle = false; // after a drag: come to rest on the nearest side
    let spinAfter = performance.now() + 600;
    let hover = false;
    let visible = true;
    let raf = 0;
    let lastActive = -1;

    const frontFace = () => {
      let best = 0;
      let bestZ = -2;
      const v = new THREE.Vector3();
      NORMALS.forEach((n, i) => {
        v.copy(n).applyQuaternion(cube.quaternion);
        if (v.z > bestZ) {
          bestZ = v.z;
          best = i;
        }
      });
      return best;
    };

    focusRef.current = (i: number) => {
      // Rotate the cube so face i points at the camera.
      target = TILT.clone().multiply(new THREE.Quaternion().setFromUnitVectors(NORMALS[i], new THREE.Vector3(0, 0, 1)));
      vel.x = vel.y = 0;
      settle = false;
      spinAfter = performance.now() + 7000;
    };

    const dom = renderer.domElement;
    const ray = new THREE.Raycaster();
    const onCube = (x: number, y: number) => {
      const b = dom.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2), camera);
      return ray.intersectObject(box).length > 0;
    };
    const turn = (dx: number, dy: number) => {
      vel.y = dx * 0.008;
      vel.x = dy * 0.008;
      cube.quaternion.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(vel.x, vel.y, 0)));
    };
    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary || !onCube(e.clientX, e.clientY)) return;
      dragging = true;
      target = null;
      vel.x = vel.y = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
      dom.style.cursor = "grabbing";
      pauseScroll();
    };
    const onMove = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      if (!dragging) {
        if (e.pointerType === "mouse") dom.style.cursor = onCube(e.clientX, e.clientY) ? "grab" : "";
        return;
      }
      turn(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging || !e.isPrimary) return;
      dragging = false;
      settle = true;
      dom.style.cursor = "grab";
      resumeScroll();
    };
    // A finger that lands on the cube turns it and the page stays still. Beside the cube, the page scrolls as usual.
    const onTouch = (e: TouchEvent) => {
      const f = e.touches[0];
      if (dragging || (f && onCube(f.clientX, f.clientY))) e.preventDefault();
    };
    // While the cube is held, nothing else moves. A sideways trackpad swipe also turns it.
    const onWheel = (e: WheelEvent) => {
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY) && onCube(e.clientX, e.clientY);
      if (!dragging && !sideways) return;
      e.preventDefault();
      if (dragging) return;
      target = null;
      settle = true;
      turn(-e.deltaX * 0.5, 0);
    };
    const onEnter = () => (hover = true);
    const onLeave = () => (hover = false);
    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);
    dom.addEventListener("touchstart", onTouch, { passive: false });
    dom.addEventListener("touchmove", onTouch, { passive: false });
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("pointerenter", onEnter);
    dom.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      dom.style.width = "100%";
      dom.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Only render while on screen.
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.05 });
    io.observe(host);

    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) {
        clock.getDelta();
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);

      if (target) {
        cube.quaternion.slerp(target, 1 - Math.pow(0.0015, dt));
        if (cube.quaternion.angleTo(target) < 0.002) target = null;
      } else if (!dragging) {
        // inertia from the last drag, then rest on the nearest side, then slow auto-spin
        if (Math.abs(vel.x) > 0.004 || Math.abs(vel.y) > 0.004) {
          cube.quaternion.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(vel.x, vel.y, 0)));
          vel.x *= 0.94;
          vel.y *= 0.94;
        } else if (settle) {
          focusRef.current(frontFace());
        } else if (!reduced && !hover && performance.now() > spinAfter) {
          cube.quaternion.premultiply(
            new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12 * dt, 0.45 * dt, 0)),
          );
        }
      }

      const f = frontFace();
      if (f !== lastActive) {
        lastActive = f;
        setActive(f);
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      dom.removeEventListener("touchstart", onTouch);
      dom.removeEventListener("touchmove", onTouch);
      dom.removeEventListener("wheel", onWheel);
      if (dragging) resumeScroll();
      dom.removeEventListener("pointerenter", onEnter);
      dom.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      edges.geometry.dispose();
      (edges.material as THREE.Material).dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      dom.remove();
    };
  }, [lang]);

  const face = FACES[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <div
          ref={mount}
          className="relative mx-auto aspect-square w-full max-w-[34rem]"
          role="img"
          aria-label={t.skills.cubeLabel}
        />
        <p className="text-center font-medium">{t.skills.cube}</p>
      </div>
      <div>
        <h3 className="text-3xl font-bold tracking-tight sm:text-5xl">{face.title[lang]}</h3>
        <p className="mt-2 min-h-14 text-lg leading-snug">{face.plain[lang]}</p>
        <ul className="mt-4 grid auto-rows-[6.75rem] grid-cols-3 gap-3">
          {face.skills.map((s, i) => (
            <motion.li
              key={face.id + s.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: EASE }}
              className="h-full"
            >
              <SkillTile name={s.name} />
            </motion.li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {FACES.map((f, i) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => focusRef.current(i)}
              className={`min-h-11 rounded-full px-5 text-sm font-semibold transition ${i === active ? "bg-amber" : "glass hover:-translate-y-0.5"}`}
            >
              {f.title[lang]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
