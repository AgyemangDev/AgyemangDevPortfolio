import { useEffect, useRef } from "react";
import { reducedMotion } from "../../lib/scroll";

const FRAGMENT = `
precision highp float;
uniform vec2 uRes, uMouse;
uniform float uTime, uScroll;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
const mat2 R = mat2(0.8, 0.6, -0.6, 0.8);
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = R * p * 2.03 + 7.1; a *= 0.5; }
  return v;
}
// Billowing density: large shapes pushed around by a slower noise field.
float cloud(vec2 p, float t) {
  float warp = fbm(p * 1.6 + vec2(t * 0.3, 3.0)) - 0.5;
  return fbm(p + vec2(-t, 0.0) + warp * 0.32);
}
void layer(inout vec3 col, vec2 p, float t, float cover, float strength) {
  float d = cloud(p, t);
  float body = smoothstep(cover, cover + 0.15, d);
  float lit = clamp((d - cloud(p + vec2(0.10, 0.16), t)) * 4.0 + 0.72, 0.0, 1.0); // sun from the upper right
  vec3 tone = mix(vec3(0.74, 0.86, 0.98), vec3(1.0), lit);
  col = mix(col, tone, body * strength);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2((uv.x - 0.5) * min(uRes.x / uRes.y, 2.0), uv.y);
  vec3 col = mix(vec3(0.80, 0.91, 1.0), vec3(0.42, 0.70, 0.97), smoothstep(-0.05, 1.05, uv.y));
  float t = uTime * 0.018;
  layer(col, p * vec2(2.6, 4.0) + vec2(3.0, 4.0 - uScroll * 0.25) + uMouse * 0.03, t, 0.52, 0.5);
  layer(col, p * vec2(1.5, 2.3) + vec2(11.0, 1.0 - uScroll * 0.42) + uMouse * 0.08, t * 1.5, 0.51, 0.96);
  gl_FragColor = vec4(col, 1.0);
}`;

/** Live clouds. They drift by themselves, climb past as you scroll and lean gently towards the mouse. */
export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return; // the CSS gradient behind stays visible
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(program, n);
    const [uRes, uMouse, uTime, uScroll] = ["uRes", "uMouse", "uTime", "uScroll"].map(u);

    const still = reducedMotion();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let time = 40;
    let scroll = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, still ? 0 : scroll / window.innerHeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      // Clouds are soft, so a low resolution looks the same and keeps scrolling smooth.
      const scale = Math.min(0.5, 900 / Math.max(canvas.clientWidth, canvas.clientHeight));
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      const k = 1 - Math.exp(-5 * dt);
      scroll += (window.scrollY - scroll) * k;
      mouse.x += (mouse.tx - mouse.x) * k * 0.5;
      mouse.y += (mouse.ty - mouse.y) * k * 0.5;
      draw();
    };
    const onMouse = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * -2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("mousemove", onMouse, { passive: true });
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full" />;
}
