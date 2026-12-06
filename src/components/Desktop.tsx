"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Github, Instagram, Linkedin, Mail, Maximize2, Minimize2, Minus, Volume2, VolumeX, X } from "lucide-react";
import { audioState, click, getMuted, key, pop, setMuted, shut } from "@/lib/sound";
import { site } from "@/content/site";
import { About, Compose, ContactCard, Cv, Finder, Todo, Trimitha, Typed, Work } from "./Panels";
import { BOLT, FileIcon, FolderIcon, HEART, PdfIcon, Pixel, STAR } from "./Icons";
import Experience from "./Experience";

type Id = "about-txt" | "todo" | "cv" | "about-folder" | "story" | "portfolio" | "contact" | "trimitha" | "compose";
const cfg: Record<Id, { title: string; w: number; tone: "cream" | "paper" | "dark" }> = {
  "about-txt": { title: "About Me.txt", w: 360, tone: "cream" },
  todo: { title: "to-do.txt", w: 320, tone: "cream" },
  cv: { title: "CV.pdf", w: 380, tone: "paper" },
  "about-folder": { title: "About Me", w: 360, tone: "paper" },
  story: { title: "The full story", w: 520, tone: "paper" },
  portfolio: { title: "Portfolio", w: 560, tone: "paper" },
  contact: { title: "Contact", w: 380, tone: "paper" },
  trimitha: { title: "Trimitha", w: 560, tone: "dark" },
  compose: { title: "New message", w: 420, tone: "paper" },
};
const icons: { id: Id; label: string; kind: "txt" | "pdf" | "folder" | "brand"; x: number; y: number }[] = [
  { id: "about-txt", label: "About Me.txt", kind: "txt", x: 7, y: 12 },
  { id: "todo", label: "to-do.txt", kind: "txt", x: 17, y: 18 },
  { id: "cv", label: "CV.pdf", kind: "pdf", x: 7, y: 32 },
  { id: "about-folder", label: "About Me", kind: "folder", x: 92, y: 10 },
  { id: "portfolio", label: "Portfolio", kind: "folder", x: 80, y: 22 },
  { id: "contact", label: "Contact", kind: "folder", x: 92, y: 33 },
  { id: "trimitha", label: "Trimitha", kind: "brand", x: 80, y: 46 },
];
const typedText = `Hi, I'm Thrinath.\n\nAI & ML student and founder of Trimitha, based in Proddatur. I build intelligent products that solve real problems.\n\n${site.availability}`;
const fmt = (d: Date) => `${d.toLocaleDateString("en-GB", { weekday: "short" })} ${d.getDate()} ${d.toLocaleDateString("en-GB", { month: "short" })} ${d.toLocaleTimeString("en-GB")}`;

const GAZE = ["center", "up", "down", "left", "right", "up-right"];
// Directions without their own portrait use a neighbour: top-left and bottom-left show "left", bottom-right shows "right".
const NEAR: Record<string, string> = { "up-left": "left", "down-left": "left", "down-right": "right" };

// What the portrait does on its own (looks around, blinks) until the mouse moves: [direction, milliseconds].
const SCRIPT: [string, number][] = [
  ["left", 500], ["down", 200], ["center", 500], ["left", 500], ["center", 300], ["up", 500], ["center", 500], ["down", 200],
  ["right", 800], ["up-right", 1000], ["center", 500], ["right", 1000], ["up-right", 700], ["center", 300], ["down", 200],
  ["center", 400], ["right", 600], ["left", 500], ["center", 800], ["up-right", 300], ["down", 150],
];

// Six portraits, one per direction. The new one fades in on top while the old one stays underneath, so there is no flicker.
function Gaze() {
  const [dir, setDir] = useState("center");
  const [bad, setBad] = useState<string[]>([]);
  const last = useRef(-1e9);
  useEffect(() => {
    let raf = 0;
    const move = (e: PointerEvent) => {
      last.current = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX - innerWidth * 0.5) / innerWidth, y = (e.clientY - innerHeight * 0.36) / innerHeight;
        const h = x > 0.1 ? "right" : x < -0.1 ? "left" : "";
        const v = y > 0.14 ? "down" : y < -0.14 ? "up" : "";
        const d = v && h ? `${v}-${h}` : v || h || "center";
        setDir(NEAR[d] ?? d);
      });
    };
    addEventListener("pointermove", move);
    // Looks around by itself until the mouse moves (and again once it has rested for a few seconds).
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (performance.now() - last.current < 3500) { timer = setTimeout(step, 400); return; }
      const [d, ms] = SCRIPT[i++ % SCRIPT.length];
      setDir(d);
      timer = setTimeout(step, ms);
    };
    timer = setTimeout(step, 300);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("pointermove", move); };
  }, []);
  const show = bad.includes(dir) ? "center" : dir;
  return (
    <div className="absolute inset-0 z-0 isolate bg-[#dcdbdc]">
      {GAZE.map((g) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={g} src={`/gaze/${g}.jpg`} alt="" decoding="async" onError={() => setBad((b) => (b.includes(g) ? b : [...b, g]))}
          className={`absolute inset-0 h-full w-full object-cover ${g === show ? "z-10 opacity-100 transition-opacity duration-300 ease-in-out" : "z-0 opacity-0 transition-opacity duration-0 delay-300"}`} />
      ))}
    </div>
  );
}

// Pink cursor path measured from the reference: [seconds, progress x, progress y] from start point to the folder.
const PATH: [number, number, number][] = [
  [0, 0, 0], [0.07, 0.034, 0.003], [0.14, 0.065, 0.006], [0.2, 0.108, 0.017], [0.27, 0.205, 0.048], [0.34, 0.31, 0.087], [0.4, 0.441, 0.153],
  [0.47, 0.587, 0.275], [0.54, 0.715, 0.449], [0.6, 0.785, 0.567], [0.67, 0.871, 0.728], [0.74, 0.92, 0.824], [0.8, 0.954, 0.894],
  [0.87, 0.977, 0.945], [0.94, 0.992, 0.975], [1, 0.998, 0.993], [1.07, 1, 1],
];

function Sticker({ left, top, children }: { left: string; top: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let dead = false;
    let drag: { kill(): void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { Draggable } = await import("gsap/Draggable");
      if (dead || !ref.current) return;
      gsap.registerPlugin(Draggable);
      drag = Draggable.create(ref.current, { bounds: "main" })[0];
    })();
    return () => { dead = true; drag?.kill(); };
  }, []);
  return <div ref={ref} style={{ left, top, touchAction: "none" }} className="absolute z-[6] cursor-grab active:cursor-grabbing">{children}</div>;
}

function Eyes() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const m = (e: PointerEvent) => {
      const dx = e.clientX - innerWidth / 2, dy = e.clientY - 14, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 200);
      setP({ x: (dx / d) * 2.5 * k, y: (dy / d) * 4 * k });
    };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, []);
  return (
    <div className="absolute left-1/2 flex -translate-x-1/2 gap-0.5" aria-hidden>
      {[0, 1].map((i) => (
        <span key={i} className="relative block h-4 w-3 rounded-full bg-white">
          <span className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-black" style={{ transform: `translate(calc(-50% + ${p.x}px), calc(-50% + ${p.y}px))` }} />
        </span>
      ))}
    </div>
  );
}

type DragLike = { kill(): void; enable(): unknown; disable(): unknown };

function Dot({ color, label, onClick, children }: { color: string; label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} title={label} className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-black/60" style={{ background: color }}>
      {children}
    </button>
  );
}

function Win({ id, i, hidden, max, onFocus, onClose, onMin, onMax, children }: {
  id: Id; i: number; hidden: boolean; max: boolean; onFocus: () => void; onClose: () => void; onMin: () => void; onMax: () => void; children: ReactNode;
}) {
  const { title, w, tone } = cfg[id];
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<DragLike | undefined>(undefined);
  const saved = useRef({ x: 0, y: 0 });
  const [slot] = useState(i);

  useEffect(() => {
    let dead = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { Draggable } = await import("gsap/Draggable");
      if (dead || !ref.current) return;
      gsap.registerPlugin(Draggable);
      gsap.from(ref.current, { scale: 0.94, opacity: 0, duration: 0.25, ease: "power3.out" });
      drag.current = Draggable.create(ref.current, { trigger: ref.current.querySelector("[data-handle]") as Element, bounds: "main" })[0];
    })();
    return () => { dead = true; drag.current?.kill(); };
  }, []);

  // Minimize: shrink and fade away, restore when the window is opened again.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    (async () => {
      const { gsap } = await import("gsap");
      if (hidden) {
        el.dataset.min = "1";
        gsap.to(el, { scale: 0.6, opacity: 0, duration: 0.2, onComplete: () => { el.style.visibility = "hidden"; el.style.pointerEvents = "none"; } });
      } else if (el.dataset.min === "1") {
        delete el.dataset.min;
        el.style.visibility = "visible";
        el.style.pointerEvents = "auto";
        gsap.to(el, { scale: 1, opacity: 1, duration: 0.2 });
      }
    })();
  }, [hidden]);

  // Full screen: fill the screen under the menu bar, remember where the window was.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    (async () => {
      const { gsap } = await import("gsap");
      if (max && el.dataset.max !== "1") {
        el.dataset.max = "1";
        saved.current = { x: Number(gsap.getProperty(el, "x")), y: Number(gsap.getProperty(el, "y")) };
        gsap.set(el, { x: 0, y: 0 });
        drag.current?.disable();
      } else if (!max && el.dataset.max === "1") {
        delete el.dataset.max;
        gsap.set(el, saved.current);
        drag.current?.enable();
      }
    })();
  }, [max]);

  const width = `min(92vw, ${w}px)`;
  const dark = tone === "dark";
  const style = max
    ? { zIndex: 10 + i, left: 0, top: 28, width: "100%", height: "calc(100dvh - 28px)" }
    : { zIndex: 10 + i, left: "50%", top: 64 + slot * 22, width, marginLeft: `calc(${width} / -2 + ${slot * 26}px)` };
  return (
    <div ref={ref} onPointerDown={onFocus} role="dialog" aria-label={title} style={style}
      className={`absolute flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,.35)] ring-1 ${max ? "rounded-none" : "rounded-xl"} ${dark ? "bg-black text-white ring-brand" : "text-ink ring-black/15"}`}>
      <div data-handle onDoubleClick={onMax} className={`flex shrink-0 cursor-grab items-center gap-2 px-3 py-2 active:cursor-grabbing ${dark ? "bg-neutral-900" : "bg-[#ececec]"}`} style={{ touchAction: "none" }}>
        <Dot color="#ff5f57" label={`Close ${title}`} onClick={onClose}><X size={9} strokeWidth={3} /></Dot>
        <Dot color="#febc2e" label={`Minimize ${title}`} onClick={onMin}><Minus size={9} strokeWidth={3} /></Dot>
        <Dot color="#28c840" label={max ? "Exit full screen" : `Full screen ${title}`} onClick={onMax}>{max ? <Minimize2 size={8} strokeWidth={3} /> : <Maximize2 size={8} strokeWidth={3} />}</Dot>
        <span className={`mx-auto pr-12 text-xs ${dark ? "text-brand" : "text-ink/70"}`}>{title}</span>
      </div>
      <div className={`${max ? "min-h-0 flex-1" : "max-h-[70dvh]"} overflow-y-auto p-4 ${dark ? "" : tone === "cream" ? "bg-[#fffdf5]" : "bg-paper"}`} data-lenis-prevent>{children}</div>
    </div>
  );
}

export default function Desktop() {
  const [boot, setBoot] = useState(true);
  const [pct, setPct] = useState(0);
  const [locked, setLocked] = useState(false);
  const [exp, setExp] = useState(false);
  const [demo, setDemo] = useState(true);
  const [idle, setIdle] = useState(false);
  const [videoOk, setVideoOk] = useState(true);
  const [hint, setHint] = useState<Id | null>(null);
  const [press, setPress] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number; w: number } | null>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const cur = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [order, setOrder] = useState<Id[]>([]);
  const [sel, setSel] = useState<Id | null>(null);
  const [mins, setMins] = useState<Id[]>([]);
  const [maxed, setMaxed] = useState<Id[]>([]);
  const [now, setNow] = useState("");
  const [muted, setM] = useState(false);
  useEffect(() => {
    const m = getMuted();
    setM(m);
    setMuted(m);
    const down = () => { click(); setLocked(false); };
    const keys = (e: KeyboardEvent) => {
      setLocked(false);
      const t = e.target as HTMLElement;
      if ((t.tagName === "INPUT" || t.tagName === "TEXTAREA") && (e.key.length === 1 || e.key === "Enter" || e.key === "Backspace")) key(e.key);
    };
    // Capture phase, so handlers that call stopPropagation (desktop icons, buttons) cannot swallow the click sound.
    addEventListener("pointerdown", down, true);
    addEventListener("keydown", keys, true);
    return () => { removeEventListener("pointerdown", down, true); removeEventListener("keydown", keys, true); };
  }, []);
  const toggle = () => { const m = !muted; setM(m); setMuted(m); if (!m) click(); };
  useEffect(() => {
    const t = setInterval(() => setNow(fmt(new Date())), 1000);
    setNow(fmt(new Date()));
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => (p >= 100 ? 100 : p + 5)), 90);
    return () => clearInterval(t);
  }, []);
  // The intro always continues by itself. Browsers keep sound locked until the first click, so if it is still locked
  // a small hint appears on the desktop after the intro.
  useEffect(() => {
    if (pct < 100) return;
    const t = setTimeout(() => { setBoot(false); if (!getMuted() && audioState() !== "running") setLocked(true); }, 300);
    return () => clearTimeout(t);
  }, [pct]);
  // Idle: after 11 seconds without any activity on the desktop, loop public/video/idle.mp4 until the mouse moves.
  useEffect(() => {
    if (boot || exp) { setIdle(false); return; }
    let t: ReturnType<typeof setTimeout>;
    const arm = () => { clearTimeout(t); t = setTimeout(() => setIdle(true), 11000); };
    const wake = () => { setIdle(false); arm(); };
    arm();
    const evs = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((e) => addEventListener(e, wake, { passive: true }));
    return () => { clearTimeout(t); evs.forEach((e) => removeEventListener(e, wake)); };
  }, [boot, exp]);
  // The loop video only plays when the desktop has been left alone for a while (not during the cursor intro).
  const showVideo = videoOk && !boot && !exp && idle && !demo;
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (showVideo) {
      v.currentTime = 0;
      v.play().catch(() => { v.muted = true; v.play().catch(() => undefined); });
    } else v.pause();
  }, [showVideo]);

  // After the intro, once the mouse has been still for 4 seconds, the pink cursor glides to the Portfolio folder (about a second),
  // hovers ~6s (tooltip, pulse ring, selection frame) and double-clicks it. Moving the mouse yourself cancels it.
  useEffect(() => {
    if (boot || !demo) return;
    let dead = false;
    let started = false;
    let tl: { kill(): void } | undefined;
    let wait: ReturnType<typeof setTimeout>;
    let lastMove = performance.now();
    const onMove = () => { lastMove = performance.now(); if (started) setDemo(false); };
    addEventListener("pointermove", onMove);
    const begin = async () => {
      started = true;
      const { gsap } = await import("gsap");
      const el = cur.current;
      const ringEl = ring.current;
      const tgt = document.querySelector('[data-icon="portfolio"] svg') as SVGElement | null;
      if (dead || !el || !ringEl || !tgt) return;
      const r = tgt.getBoundingClientRect();
      const sx = innerWidth * 0.36, sy = innerHeight * 0.99;
      const ex = r.left + r.width * 0.65, ey = r.top + r.height * 0.55;
      gsap.set(el, { x: sx, y: sy, opacity: 0 });
      gsap.set(ringEl, { opacity: 0, scale: 0.3 });
      const t = gsap.timeline();
      t.to(el, { opacity: 1, duration: 0.12 }).to({}, { duration: 0.2 });
      for (let k = 1; k < PATH.length; k++) {
        t.to(el, { x: sx + (ex - sx) * PATH[k][1], y: sy + (ey - sy) * PATH[k][2], duration: PATH[k][0] - PATH[k - 1][0], ease: "none" });
      }
      t.call(() => { setSel("portfolio"); setHint("portfolio"); })
        .fromTo(ringEl, { opacity: 0.9, scale: 0.3 }, { opacity: 0, scale: 1.8, duration: 0.7, ease: "power2.out" }, "<")
        .to({}, { duration: 5.9 })
        .call(() => { setPress(true); click(); })
        .to({}, { duration: 0.16 })
        .call(click)
        .to({}, { duration: 0.14 })
        .to(el, { opacity: 0, duration: 0.15 })
        .call(() => { setHint(null); setPress(false); })
        .to({}, { duration: 0.3 })
        .call(() => { setSel(null); setDemo(false); open("portfolio"); });
      tl = t;
    };
    const poll = () => {
      if (dead) return;
      if (performance.now() - lastMove >= 4000) void begin();
      else wait = setTimeout(poll, 250);
    };
    wait = setTimeout(poll, 250);
    return () => { dead = true; clearTimeout(wait); tl?.kill(); removeEventListener("pointermove", onMove); setHint(null); setPress(false); };
  }, [boot, demo]);
  useEffect(() => {
    if (boot || !demo) return;
    const stop = () => setDemo(false);
    addEventListener("pointerdown", stop);
    addEventListener("keydown", stop);
    return () => { removeEventListener("pointerdown", stop); removeEventListener("keydown", stop); };
  }, [boot, demo]);

  const open = (id: Id) => {
    if (id === "portfolio") {
      const r = (document.querySelector('[data-icon="portfolio"] svg') as SVGElement | null)?.getBoundingClientRect();
      setOrigin(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width } : null);
      setExp(true);
      return;
    }
    if (!order.includes(id) || mins.includes(id)) pop();
    setMins((m) => m.filter((x) => x !== id));
    setOrder((o) => [...o.filter((x) => x !== id), id]);
  };
  const close = (id: Id) => {
    shut();
    setOrder((o) => o.filter((x) => x !== id));
    setMins((m) => m.filter((x) => x !== id));
    setMaxed((m) => m.filter((x) => x !== id));
  };
  const minimize = (id: Id) => setMins((m) => [...m.filter((x) => x !== id), id]);
  const toggleMax = (id: Id) => setMaxed((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  const body = (id: Id): ReactNode =>
    ({
      "about-txt": <Typed text={typedText} />, todo: <Todo />, cv: <Cv />, "about-folder": <Finder onOpen={open} />, story: <About />,
      portfolio: <Work />, contact: <ContactCard onNew={() => open("compose")} />, trimitha: <Trimitha />, compose: <Compose />,
    })[id];
  const social = [[Github, site.links.github, "GitHub"], [Linkedin, site.links.linkedin, "LinkedIn"], [Instagram, site.links.instagram, "Instagram"]] as const;
  return (
    <>
      <Gaze />
      {videoOk && (
        // Mounted from the start so it is already loaded when the intro card ends; it starts from 0:00 each time it is shown.
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video ref={vid} src="/video/idle.mp4" playsInline loop preload="auto" muted={muted} onError={() => setVideoOk(false)}
          className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-300 ${showVideo ? "opacity-100" : "opacity-0"}`} />
      )}
      <div className="absolute inset-0" onPointerDown={() => setSel(null)} />
      <header className="absolute inset-x-0 top-0 z-40 flex h-7 items-center gap-4 bg-neutral-800/80 px-3 text-xs text-white backdrop-blur">
        <b className="flex items-center gap-1.5"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M5 0l5 5-5 5-5-5z" fill="#fff" /></svg>{site.name}</b>
        <button onClick={() => open("portfolio")}>Portfolio</button>
        <button onClick={() => open("about-folder")}>About</button>
        <button onClick={() => open("contact")}>Contact</button>
        <Eyes />
        <div className="ml-auto flex items-center gap-3">
          {social.map(([I, h, l]) => <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="hidden sm:block"><I size={14} /></a>)}
          <a href={`mailto:${site.email}`} aria-label="Email" className="hidden sm:block"><Mail size={14} /></a>
          <button onPointerDown={(e) => e.stopPropagation()} onClick={toggle} aria-label={muted ? "Turn sounds on" : "Mute sounds"} aria-pressed={!muted} className="px-0.5">
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <span className="hidden tabular-nums md:block">{now}</span>
        </div>
      </header>
      {icons.map(({ id, label, kind, x, y }) => (
        <button key={id} data-icon={id} style={{ left: `${x}%`, top: `${y}%` }} onPointerDown={(e) => { e.stopPropagation(); setSel(id); }}
          onDoubleClick={() => open(id)} onClick={() => matchMedia("(pointer: coarse)").matches && open(id)} onKeyDown={(e) => e.key === "Enter" && open(id)}
          className={`group absolute z-[5] flex w-24 -translate-x-1/2 flex-col items-center gap-1 text-xs ${exp && id === "portfolio" ? "invisible" : ""}`}>
          <span className={`pointer-events-none absolute -top-7 right-1/2 -mr-1.5 whitespace-nowrap rounded-lg bg-white px-3 py-1 text-[11px] shadow-md transition-opacity duration-300 group-hover:opacity-100 ${hint === id ? "opacity-100" : "opacity-0"}`}>double-click to open</span>
          <span className="relative grid place-items-center p-2.5">
            <span className={`pointer-events-none absolute inset-0 rounded-2xl border-2 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 ${hint === id ? (press ? "scale-90 border-white opacity-100" : "scale-100 border-white/60 opacity-100") : "scale-90 border-white/60 opacity-0"}`} />
            {kind === "txt" ? <FileIcon /> : kind === "pdf" ? <PdfIcon /> : kind === "brand" ? <FolderIcon back="#0e7490" front="#22d3ee" /> : <FolderIcon />}
          </span>
          <span className={`rounded px-1.5 py-0.5 ${sel === id ? "bg-[#1a73e8] text-white" : "text-[#2b2b2b]"}`}>{label}</span>
        </button>
      ))}
      <Sticker left="11%" top="56%"><Pixel rows={HEART} colors={{ x: "#1a8cf0" }} /></Sticker>
      <Sticker left="19%" top="58%"><Pixel rows={BOLT} colors={{ x: "#8f5bff" }} /></Sticker>
      <Sticker left="8%" top="68%"><Pixel rows={STAR} colors={{ x: "#ffc72c" }} /></Sticker>
      {order.map((id, i) => (
        <Win key={id} id={id} i={i} hidden={mins.includes(id)} max={maxed.includes(id)} onFocus={() => open(id)} onClose={() => close(id)} onMin={() => minimize(id)} onMax={() => toggleMax(id)}>{body(id)}</Win>
      ))}
      {mins.length > 0 && (
        <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-2 rounded-2xl bg-white/55 p-2 backdrop-blur">
          {mins.map((id) => <button key={id} onClick={() => open(id)} className="rounded-lg bg-white/90 px-3 py-1.5 text-xs shadow">{cfg[id].title}</button>)}
        </div>
      )}
      {demo && (
        <div ref={cur} className="pointer-events-none fixed left-0 top-0 z-[55] opacity-0" aria-hidden>
          <span ref={ring} className="absolute left-0 top-0 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#c04fd0] opacity-0" />
          <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1v17l5-4 3 7 3-1-3-7h6z" fill="#ff4f9a" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <span className="-mt-1 ml-3 inline-block rounded-md bg-[#ff4f9a] px-1.5 py-0.5 text-[10px] font-semibold text-white">Thrinath</span>
        </div>
      )}
      {!boot && demo && <button onClick={() => setDemo(false)} className="absolute bottom-6 right-6 z-[56] rounded-full bg-ink/85 px-4 py-2 text-xs text-white">skip intro ›</button>}
      {locked && !boot && !exp && <div className="pointer-events-none absolute bottom-6 left-1/2 z-[56] -translate-x-1/2 rounded-full bg-ink/85 px-4 py-2 text-xs text-white">click anywhere to turn sound on</div>}
      {exp && <Experience origin={origin} muted={muted} onSound={toggle} onExit={(c) => { setExp(false); if (c) open("compose"); }} />}
      {boot && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-[#d9dad6]">
          <div className="w-56 rounded-xl bg-white/90 p-4 text-xs shadow-xl">
            <p className="flex items-center gap-1.5 font-semibold"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M5 0l5 5-5 5-5-5z" fill="#1d1d1f" /></svg>{site.name}</p>
            <p className="mt-2">starting up...</p>
            <div className="mt-1 h-1 rounded bg-black/10"><div className="h-1 rounded bg-ink transition-[width]" style={{ width: `${pct}%` }} /></div>
            <p className="mt-2 text-[10px] text-ink/50">loading portrait and projects</p>
          </div>
          <button onClick={() => setBoot(false)} className="absolute bottom-6 right-6 rounded-full bg-ink/85 px-4 py-2 text-xs text-white">skip intro ›</button>
        </div>
      )}
    </>
  );
}
