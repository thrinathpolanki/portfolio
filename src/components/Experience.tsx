"use client";
import { useEffect, useId, useRef, useState } from "react";
import { BookOpen, Briefcase, Cpu, Folder, Globe, HeartPulse, Lightbulb, Mail, Monitor, Music, Rocket, Smile, Star, Users, Volume2, VolumeX, X } from "lucide-react";
import { site } from "@/content/site";
import { awards, cardColors, cats, eduNotes, journey, pills, projectCat, services, tools } from "@/content/story";
import { BOLT, FolderIcon, GlossHeart, Pixel, STAR } from "./Icons";
import { dropdown, flip, key, whoosh } from "@/lib/sound";

type Project = (typeof site.projects)[number];
type NavItem = [string, typeof Monitor, string, () => void];
const J = { idea: Lightbulb, launch: Rocket, globe: Globe, work: Briefcase, lead: Users, music: Music };
const polaGrad = ["#ff4f9a,#8f5bff", "#ff6a2b,#ffd23f", "#22d3ee,#1a8cf0", "#8f5bff,#22d3ee", "#ffd23f,#ff6a2b", "#1d1d1f,#22d3ee"];

function Cutout({ src, className = "" }: { src: string; className?: string }) {
  const [ok, setOk] = useState(true);
  // eslint-disable-next-line @next/next/no-img-element
  if (ok) return <img src={src} alt={site.name} onError={() => setOk(false)} className={className} />;
  return <div className={`grid aspect-[3/4] place-items-center rounded-[45%] bg-gradient-to-br from-[#ff4f9a] to-[#8f5bff] text-7xl font-bold text-white ${className}`}>TP</div>;
}

function TypeHead({ text, ready }: { text: string; ready: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!ready || !seen) return;
    let i = 0;
    const t = setInterval(() => { i++; setN(i); key(text[i - 1]); if (i >= text.length) clearInterval(t); }, 120);
    return () => clearInterval(t);
  }, [ready, seen, text]);
  const done = n >= text.length;
  return (
    <h2 ref={ref} className="relative inline-block min-h-[1.2em] text-6xl font-medium lowercase md:text-8xl">
      <span aria-hidden className={`absolute inset-0 origin-left bg-[#cfe3ff] transition-transform duration-500 ease-out ${done ? "scale-x-100" : "scale-x-0"}`} />
      <span className="relative">{text.slice(0, n)}</span>
      {!done && <span className="relative animate-pulse">|</span>}
      {done && <><i className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 rounded-full bg-[#1a8cf0]" /><i className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 rounded-full bg-[#1a8cf0]" /></>}
    </h2>
  );
}

function Torn({ color, flipped = false, className = "" }: { color: string; flipped?: boolean; className?: string }) {
  const pts = Array.from({ length: 61 }, (_, i) => `${i * 20},${4 + ((i * 7919) % 14)}`).join(" ");
  return (
    <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className={`block h-6 w-full ${flipped ? "rotate-180" : ""} ${className}`} aria-hidden>
      <polygon points={`0,24 ${pts} 1200,24`} fill={color} />
    </svg>
  );
}

// The yellow wavy band: its text slides along the curve as you scroll (down moves it one way, up moves it back).
function Wave({ text, dir = 1 }: { text: string; dir?: 1 | -1 }) {
  const id = "wv" + useId().replace(/:/g, "");
  const tp = useRef<SVGTextPathElement>(null);
  const t = `${text}  •  `.repeat(24);
  useEffect(() => {
    const el = tp.current;
    const sc = el?.closest("[data-scroller]") as HTMLElement | null;
    if (!el || !sc) return;
    const calc = () => (dir === 1 ? -sc.scrollTop * 0.6 : -3000 + sc.scrollTop * 0.6);
    let cur = calc(), target = cur, raf = 0;
    el.setAttribute("startOffset", String(cur));
    const tick = () => {
      cur += (target - cur) * 0.12;
      el.setAttribute("startOffset", cur.toFixed(1));
      raf = Math.abs(target - cur) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => { target = calc(); if (!raf) raf = requestAnimationFrame(tick); };
    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => { sc.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [dir]);
  return (
    <svg viewBox="0 0 1600 200" className="block h-auto w-full" aria-hidden>
      <path id={id} d="M-200,100 C0,20 200,180 400,100 S800,20 1000,100 S1400,180 1600,100 S2000,20 2200,100" fill="none" stroke="#ffd23f" strokeWidth="70" />
      <text fontSize="38" fontWeight="800" fill="#1d1d1f" letterSpacing="2">
        <textPath ref={tp} href={`#${id}`} startOffset="0">{t}</textPath>
      </text>
    </svg>
  );
}

function Badge({ big, small, color, ink, className }: { big: string; small: string; color: string; ink?: boolean; className: string }) {
  const id = "bd" + useId().replace(/:/g, "");
  const tx = ink ? "#1d1d1f" : "#fff";
  return (
    <div data-badge className={`absolute grid h-24 w-24 place-items-center rounded-full shadow-lg md:h-28 md:w-28 ${className}`} style={{ background: color }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]" aria-hidden>
        <path id={id} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" fill="none" />
        <text fontSize="9" fontWeight="700" fill={tx} letterSpacing="1.4"><textPath href={`#${id}`}>{`${small} • `.repeat(3)}</textPath></text>
      </svg>
      <b className="text-xl md:text-2xl" style={{ color: tx }}>{big}</b>
    </div>
  );
}

// Education row: click the folder and the details drop down (the folder opens, with a rising chime; closing falls).
function EduRow({ title, place, when, note }: { title: string; place: string; when: string; note: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div data-rise style={{ opacity: 0 }} className="mt-2">
      <button onClick={() => { dropdown(!open); setOpen(!open); }} aria-expanded={open} className="flex w-full items-center gap-3 text-left">
        <span className="shrink-0 [&>svg]:h-8 [&>svg]:w-auto"><FolderIcon open={open} /></span>
        <span className="text-xs"><b className="block text-[13px]">{title}</b><i className="text-ink/60">{place}</i></span>
      </button>
      <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="ml-11 pt-1.5 text-xs leading-relaxed text-ink/80"><b>{when.replace(" - ", " — ")}.</b> {note}</p>
        </div>
      </div>
    </div>
  );
}

function Butterfly({ x, y, c1, c2 }: { x: string; y: string; c1: string; c2: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let dead = false;
    let tw: { kill(): void } | undefined;
    let off: (() => void) | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const el = ref.current;
      if (dead || !el) return;
      const wander = () => {
        if (dead) return;
        tw = gsap.to(el, { x: gsap.utils.random(-60, 60), y: gsap.utils.random(-50, 50), rotation: gsap.utils.random(-25, 25), duration: gsap.utils.random(2, 4), ease: "sine.inOut", onComplete: wander });
      };
      wander();
      const flee = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY, d = Math.hypot(dx, dy) || 1;
        if (d < 140) { tw?.kill(); gsap.to(el, { x: `+=${(dx / d) * 120}`, y: `+=${(dy / d) * 120}`, duration: 0.6, ease: "power2.out", onComplete: wander }); }
      };
      addEventListener("pointermove", flee);
      off = () => removeEventListener("pointermove", flee);
    })();
    return () => { dead = true; tw?.kill(); off?.(); };
  }, []);
  return (
    <div ref={ref} style={{ left: x, top: y }} className="pointer-events-none absolute z-10" aria-hidden>
      <svg viewBox="0 0 40 30" width="44" height="33">
        <g className="flap" style={{ transformOrigin: "20px 15px" }}>
          <path d="M20 15C12 2 2 4 3 13c1 7 9 8 17 2z" fill={c1} /><path d="M20 15C12 28 5 27 7 21c1-4 7-6 13-6z" fill={c2} />
          <path d="M20 15C28 2 38 4 37 13c-1 7-9 8-17 2z" fill={c1} /><path d="M20 15C28 28 35 27 33 21c-1-4-7-6-13-6z" fill={c2} />
        </g>
        <rect x="19" y="9" width="2" height="14" rx="1" fill="#3b1d0f" />
      </svg>
    </div>
  );
}

export default function Experience({ origin, muted, onSound, onExit }: { origin: { x: number; y: number; w: number } | null; muted: boolean; onSound: () => void; onExit: (compose?: boolean) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, sl: 0 });
  const [ready, setReady] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const blur = useRef<HTMLDivElement>(null);
  const tab = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [filter, setFilter] = useState("all");
  const [openCard, setOpenCard] = useState<Project | null>(null);
  const [pg, setPg] = useState(0);
  const [act, setAct] = useState(2);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const total = awards.length + 1;

  // Closing is the opening in reverse: the page shrinks back into a blue folder that flies to the desktop icon.
  const leave = (compose?: boolean) => {
    if (leaving) return;
    setLeaving(true);
    (async () => {
      const { gsap } = await import("gsap");
      const f = frame.current, b = blur.current, tb = tab.current;
      if (!f || !b || !tb) { onExit(compose); return; }
      const W = innerWidth, H = innerHeight;
      const o = origin ?? { x: W * 0.8, y: H * 0.25, w: 60 };
      whoosh(false);
      gsap.timeline({ onComplete: () => onExit(compose) })
        .to(f, { backgroundColor: "#5bb5ee", duration: 0.2 }, 0)
        .to(tb, { opacity: 1, duration: 0.2 }, 0)
        .to(f, { x: o.x - W / 2, y: o.y - H / 2, scale: Math.max(0.04, o.w / W), duration: 0.55, ease: "power3.in" }, 0.05)
        .to(f, { "--pad": "6vw", "--fr": "4vw", "--pr": "3vw", duration: 0.5, ease: "power2.in" }, 0.05)
        .to(b, { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.4);
    })();
  };
  const go = (id: string) => root.current?.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
  const turn = (d: number) => {
    const n = Math.min(total - 1, Math.max(0, pg + d));
    if (n === pg) return;
    flip();
    setPg(n);
    (async () => {
      const { gsap } = await import("gsap");
      const el = root.current?.querySelector(".book-r");
      if (el) gsap.fromTo(el, { rotateY: -80, opacity: 0.2, transformOrigin: "left center" }, { rotateY: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
    })();
  };
  const swing = (el: HTMLElement) => {
    (async () => {
      const { gsap } = await import("gsap");
      gsap.fromTo(el, { rotation: gsap.utils.random(-14, 14), transformOrigin: "50% 0%" }, { rotation: 0, duration: 1.6, ease: "elastic.out(1,0.25)" });
    })();
  };

  // Opening: the desktop blurs while the folder icon zooms into the full-screen page (fast start, slow finish).
  useEffect(() => {
    let dead = false;
    let tl: { kill(): void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const f = frame.current, b = blur.current, tb = tab.current;
      if (dead || !f || !b || !tb) return;
      const W = innerWidth, H = innerHeight;
      const o = origin ?? { x: W * 0.8, y: H * 0.25, w: 60 };
      gsap.set(f, { x: o.x - W / 2, y: o.y - H / 2, scale: Math.max(0.04, o.w / W), "--pad": "6vw", "--fr": "4vw", "--pr": "3vw", backgroundColor: "#5bb5ee", opacity: 1, transformOrigin: "50% 50%" });
      gsap.set(tb, { opacity: 1 });
      whoosh(true);
      tl = gsap.timeline({ onComplete: () => { gsap.set(f, { clearProps: "transform" }); setReady(true); } })
        .to(b, { opacity: 1, duration: 0.35, ease: "power1.out" }, 0)
        .to(f, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, 0.05)
        .to(f, { "--pad": "0vw", "--fr": "0vw", "--pr": "0vw", duration: 0.7, ease: "power3.out" }, 0.05)
        .to(f, { backgroundColor: "#ffffff", duration: 0.3 }, 0.45)
        .to(tb, { opacity: 0, duration: 0.3 }, 0.4);
    })();
    return () => { dead = true; tl?.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A small blue ring follows the mouse inside the portfolio, grows over links and buttons, pulses on click,
  // and disappears whenever the pointer is outside the page.
  useEffect(() => {
    let dead = false;
    let off: (() => void) | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const el = ring.current;
      if (dead || !el) return;
      const qx = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3" }), qy = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3" });
      const hot = (t: EventTarget | null) => ((t as HTMLElement | null)?.closest?.("a,button") ? 2 : 1);
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        el.style.opacity = "1";
        qx(e.clientX);
        qy(e.clientY);
        gsap.to(el, { scale: hot(e.target), duration: 0.2 });
      };
      const down = (e: PointerEvent) => { if (e.pointerType === "mouse") gsap.fromTo(el, { scale: 0.6 }, { scale: hot(e.target), duration: 0.35, ease: "back.out(3)" }); };
      const hide = () => { el.style.opacity = "0"; };
      const out = (e: PointerEvent) => { if (!e.relatedTarget) hide(); };
      addEventListener("pointermove", move);
      addEventListener("pointerdown", down);
      addEventListener("pointerout", out);
      document.addEventListener("mouseleave", hide);
      addEventListener("blur", hide);
      off = () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerdown", down);
        removeEventListener("pointerout", out);
        document.removeEventListener("mouseleave", hide);
        removeEventListener("blur", hide);
      };
    })();
    return () => { dead = true; off?.(); };
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { if (openCard) setOpenCard(null); else leave(); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  useEffect(() => {
    if (!menu) return;
    const c = () => setMenu(null);
    addEventListener("click", c);
    return () => removeEventListener("click", c);
  }, [menu]);
  useEffect(() => {
    const el = end.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => { clearTimeout(t); if (e.isIntersecting) t = setTimeout(() => leave(true), 900); }, { threshold: 1 });
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready) return;
    let dead = false;
    let ctx: { revert(): void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const scope = root.current;
      if (dead || !scope) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.defaults({ scroller: scope });
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-rise]").filter((el) => !el.closest("#about")).forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => gsap.to(el, { y: -Number(el.dataset.par) * 120, ease: "none", scrollTrigger: { trigger: el, scrub: true, start: "top bottom", end: "bottom top" } }));
        gsap.from("[data-folder]", { scale: 0, opacity: 0, rotation: -20, duration: 0.7, ease: "back.out(1.8)", stagger: 0.12, scrollTrigger: { trigger: "#links", start: "top 60%" } });
        gsap.utils.toArray<HTMLElement>("[data-toast]").forEach((el, k) => gsap.to(el, { "--b": 0.5 + k * 0.22, ease: "none", scrollTrigger: { trigger: el, scrub: true, start: "top 70%", end: "bottom 10%" } }));
        gsap.from("[data-hero] span", { y: 60, opacity: 0, rotate: 6, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#work", start: "top 55%" } });
        gsap.from("[data-badge]", { scale: 0, rotation: -90, duration: 0.8, ease: "back.out(1.7)", stagger: 0.15, scrollTrigger: { trigger: "#work", start: "top 45%" } });
        const fan = gsap.utils.toArray<HTMLElement>("[data-card]");
        const step = innerWidth < 640 ? 54 : 128;
        fan.forEach((el) => gsap.set(el, { xPercent: -50, x: 0, y: 70, rotation: 0, opacity: 0 }));
        ScrollTrigger.create({ trigger: "#cards", start: "top 65%", once: true, onEnter: () => fan.forEach((el, k) => { const m = k - (fan.length - 1) / 2; gsap.to(el, { x: m * step, rotation: m * 5, y: Math.abs(m) * 12, opacity: 1, duration: 0.9, delay: k * 0.09, ease: "back.out(1.4)" }); }) });
        gsap.from("[data-svc]", { x: 90, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#what", start: "top 75%" } });
        gsap.from("[data-pola]", { y: -170, opacity: 0, rotation: () => gsap.utils.random(-25, 25), duration: 1.2, ease: "elastic.out(1,0.45)", stagger: 0.12, scrollTrigger: { trigger: "#journey", start: "top 45%" } });
        gsap.from("[data-book]", { y: 80, opacity: 0, scale: 0.94, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "#book", start: "top 65%" } });
      }, scope);
      setTimeout(() => ScrollTrigger.refresh(), 400);
    })();
    return () => { dead = true; ctx?.revert(); };
  }, [ready]);

  // About scene, after the zoom: heading types, then the paragraph, education, skills and tools appear one after another.
  useEffect(() => {
    if (!ready) return;
    let dead = false;
    let ctx: { revert(): void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const sc = root.current;
      if (dead || !sc) return;
      ctx = gsap.context(() => {
        gsap.fromTo("#about [data-rise]", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.35, delay: 1.5 });
        gsap.fromTo("#about [data-pill]", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)", stagger: 0.06, delay: 2.6 });
        gsap.fromTo("#about [data-sticker]", { opacity: 0, scale: 0, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: "back.out(2.2)", stagger: 0.25, delay: 1.2 });
      }, sc);
    })();
    return () => { dead = true; ctx?.revert(); };
  }, [ready]);

  const nav: NavItem[] = [
    ["Desktop", Monitor, "#8b8d94", () => leave()], ["About", Smile, "#ffb703", () => go("about")], ["Links", Folder, "#fb8500", () => go("links")],
    ["Work", Star, "#ff4f9a", () => go("work")], ["Recognition", BookOpen, "#9d0d28", () => go("book")], ["Contact", Mail, "#1a8cf0", () => leave(true)],
    [muted ? "Turn sounds on" : "Mute sounds", muted ? VolumeX : Volume2, "#3a3a3c", onSound],
  ];
  const links: [string, string, number, number, boolean, boolean][] = [
    ["CV resume", "/resume/Thrinath_Polanki_Resume.pdf", 12, 22, true, false], ["LinkedIn", site.links.linkedin, 84, 26, false, false],
    ["Instagram", site.links.instagram, 14, 74, false, false], ["GitHub", site.links.github, 80, 76, false, false], ["Trimitha", site.trimitha.site, 50, 8, false, true],
  ];
  const sc: React.CSSProperties = { WebkitMaskImage: "radial-gradient(circle at 82% 14%, transparent calc(var(--b) * 38%), #000 calc(var(--b) * 38% + 1px))", maskImage: "radial-gradient(circle at 82% 14%, transparent calc(var(--b) * 38%), #000 calc(var(--b) * 38% + 1px))" };
  const a = awards[pg];

  return (
    <div className="fixed inset-0 z-50 cursor-none [&_*]:!cursor-none">
      <div ref={blur} className="absolute inset-0 bg-[#d9dad6]/40 opacity-0 backdrop-blur-xl" />
      <div ref={frame} className="absolute inset-0 opacity-0" style={{ background: "#5bb5ee", padding: "var(--pad, 0px)", borderRadius: "var(--fr, 0px)" }}>
        <span ref={tab} className="absolute -top-[2.6vw] left-[3vw] h-[3vw] w-[16vw] rounded-t-[1.6vw] bg-[#5bb5ee]" aria-hidden />
        <div className="relative h-full w-full overflow-hidden bg-white" style={{ borderRadius: "var(--pr, 0px)" }}>
      <button onClick={() => leave()} className="absolute left-3 top-3 z-[70] rounded-full bg-neutral-800 px-3 py-1.5 text-xs text-white">‹ back to desktop</button>
      <nav aria-label="Sections" className="absolute left-1/2 top-3 z-[70] flex -translate-x-1/2 gap-1.5 rounded-2xl bg-white/80 p-1.5 shadow-lg backdrop-blur">
        {nav.map(([label, I, c, fn]) => (
          <button key={label} onClick={fn} aria-label={label} title={label} className="grid h-8 w-8 place-items-center rounded-lg text-white transition-transform hover:scale-110" style={{ background: c }}><I size={16} /></button>
        ))}
      </nav>
      <div ref={root} data-scroller className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-white text-ink" data-lenis-prevent>
        <section id="about" className="relative flex min-h-dvh items-center justify-center px-6 pb-16 pt-24">
          <div className="grid w-full max-w-5xl items-center gap-10 md:grid-cols-[280px_1fr]">
            <div data-par="0.3" className="relative mx-auto w-56 md:w-full">
              <Cutout src="/cutout/about.png" className="w-full" />
              <span data-sticker onPointerEnter={(e) => swing(e.currentTarget)} style={{ opacity: 0 }} className="absolute -left-6 top-6"><span className="float inline-block"><GlossHeart size={44} /></span></span>
              <span data-sticker onPointerEnter={(e) => swing(e.currentTarget)} style={{ opacity: 0 }} className="absolute -right-4 bottom-10"><span className="float inline-block"><Pixel rows={BOLT} colors={{ x: "#8f5bff" }} px={7} /></span></span>
              <span data-sticker onPointerEnter={(e) => swing(e.currentTarget)} style={{ opacity: 0 }} className="absolute -right-2 top-0"><span className="float inline-block"><Pixel rows={STAR} colors={{ x: "#ffc72c" }} px={6} /></span></span>
            </div>
            <div>
              <TypeHead text="about me" ready={ready} />
              <p data-rise style={{ opacity: 0 }} className="mt-5 max-w-xl text-sm leading-relaxed text-ink/80">{site.intro} {site.bio[1]}</p>
              <h3 data-rise style={{ opacity: 0 }} className="mt-5 text-sm font-semibold">Education</h3>
              {site.education.map((e, k) => <EduRow key={e.title} title={e.title} place={e.place} when={e.when} note={eduNotes[k]} />)}
              <h3 data-rise style={{ opacity: 0 }} className="mt-5 text-sm font-semibold">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {pills.map((p) => <span data-pill key={p.t} style={{ opacity: 0 }}><span className="float inline-block rounded-full px-3 py-1 text-xs font-medium text-white" style={{ background: p.c }}>{p.t} · {p.l}</span></span>)}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <span data-pill key={t.s} className="group relative grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold text-white" style={{ background: t.c, opacity: 0 }}>
                    {t.s}
                    <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">{t.n}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="links" className="relative flex min-h-dvh items-center justify-center overflow-hidden">
          <div className="relative h-[80dvh] w-full max-w-5xl" onContextMenu={(e) => { e.preventDefault(); setMenu({ x: e.clientX, y: e.clientY }); }}>
            <div className="absolute inset-0 grid place-items-center"><div data-par="0.2" className="w-52 md:w-60"><Cutout src="/cutout/links.png" className="w-full" /></div></div>
            <p className="float absolute left-1/2 top-[34%] ml-16 rounded-full bg-white px-3 py-1 text-[11px] shadow-md ring-1 ring-black/10">right-click me</p>
            <span className="float absolute left-[34%] top-[40%]"><GlossHeart size={48} /></span>
            {links.map(([label, href, x, y, dl, brand]) => (
              <a key={label} data-folder href={href} {...(dl ? { download: true } : { target: "_blank", rel: "noreferrer" })} style={{ left: `${x}%`, top: `${y}%` }}
                className="float absolute flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium transition-transform hover:scale-110">
                {brand ? <FolderIcon back="#0e7490" front="#22d3ee" /> : <FolderIcon />}{label}
              </a>
            ))}
          </div>
        </section>

        <section id="toc" className="relative px-6 py-24 text-center">
          <h2 data-rise className="text-5xl font-medium md:text-8xl">table of content</h2>
          <div className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-12">
            {cats.map((c, k) => (
              <div key={c.id}>
                <p className="text-xs text-ink/50">(0{k + 1})</p>
                <div data-toast className="mx-auto mt-2 h-56 w-52 rounded-b-2xl rounded-t-[50%] shadow-xl ring-8 ring-inset ring-white/30"
                  style={{ ...sc, ["--b" as string]: 0, background: `radial-gradient(circle at 50% 35%, ${c.color}cc, ${c.color})` }} />
                <p className="mt-3 inline-block rounded px-2 py-0.5 text-sm font-semibold" style={{ background: `${c.color}33` }}>{c.label}</p>
                <p className="mx-auto mt-1 max-w-[13rem] text-xs text-ink/60">{c.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="relative z-10 bg-[#ff4f9a] pt-28 text-center text-white">
          <div className="absolute -top-20 left-1/2 h-44 w-[140%] -translate-x-1/2 rounded-[50%] bg-[#ff4f9a]" />
          <div className="absolute -left-10 top-6 grid h-44 w-44 place-items-center rounded-full border-8 border-white bg-[#ffd23f] text-ink md:h-56 md:w-56" aria-hidden><Cpu size={64} /></div>
          <div className="absolute -right-10 top-24 grid h-44 w-44 place-items-center rounded-full border-8 border-white bg-[#d6ebff] text-[#1a8cf0] md:h-56 md:w-56" aria-hidden><HeartPulse size={64} /></div>
          <div className="relative mx-auto max-w-3xl px-6">
            <h2 data-hero className="text-4xl font-extrabold uppercase leading-[1.02] md:text-7xl">{"AI that solves real-world problems".split(" ").map((w) => <span key={w} className="mr-3 inline-block">{w}</span>)}</h2>
            <p className="mx-auto mt-5 max-w-md text-sm">Six projects across machine learning, NLP and health tech. Pick a card, open the details.</p>
            <div className="mt-5 flex justify-center gap-3">
              <button onClick={() => go("cards")} className="rounded-full bg-[#ffd23f] px-5 py-2 text-sm font-semibold text-ink">see the projects</button>
              <button onClick={() => go("what")} className="rounded-full border border-white px-5 py-2 text-sm">what I do</button>
            </div>
          </div>
          <div className="relative mt-16 h-40">
            <Badge big="6" small="PROJECTS" color="#8f5bff" className="left-[8%] top-0" />
            <Badge big="3" small="INTERNSHIPS" color="#ff6a2b" className="left-[30%] top-10" />
            <Badge big="4" small="TRIMITHA PRODUCTS" color="#1a8cf0" className="right-[28%] top-0" />
            <Badge big="10" small="TOP 10 PROMPTWARS" color="#ffd23f" ink className="right-[7%] top-10" />
          </div>
          <Wave text="AI • MACHINE LEARNING • GENERATIVE AI • FULL-STACK • COMPUTER VISION • NLP • TRIMITHA" />
        </section>

        <section id="cards" className="relative bg-[#fff3e1] pb-24 pt-10 text-center">
          <p className="text-xl">★</p>
          <p className="mx-auto w-fit rounded-full bg-[#ffd0e4] px-3 py-0.5 text-[10px] uppercase tracking-widest text-[#c4122f]">selected work</p>
          <h2 data-rise className="mt-3 text-4xl font-extrabold uppercase leading-tight text-[#3b1d0f] md:text-6xl">pick a card,<br />any card</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
            {[{ id: "all", label: "All" }, ...cats].map((c) => (
              <button key={c.id} onClick={() => setFilter(c.id)} className={`rounded-full border-2 px-4 py-1 ${filter === c.id ? "border-[#ff4f9a] bg-[#ff4f9a] text-white" : "border-[#3b1d0f] text-[#3b1d0f]"}`}>{c.label}</button>
            ))}
          </div>
          <div className="relative mx-auto mt-10 h-[340px] max-w-5xl">
            {site.projects.map((p, k) => {
              const match = filter === "all" || projectCat[p.id] === filter;
              const dark = cardColors[k] === "#ffd23f";
              return (
                <div key={p.id} data-card className="absolute left-1/2 top-4" style={{ zIndex: k }}>
                  <button onClick={() => setOpenCard(p)} className={`block h-72 w-44 rounded-2xl p-3 text-left shadow-xl transition hover:-translate-y-3 ${dark ? "text-ink" : "text-white"} ${match ? "" : "opacity-30 grayscale"}`} style={{ background: cardColors[k] }}>
                    <span className="rounded bg-white px-1.5 text-[10px] font-bold text-ink">0{k + 1}</span>
                    <h3 className="mt-2 text-lg font-extrabold uppercase leading-tight">{p.title}</h3>
                    <p className="text-xs opacity-80">{cats.find((c) => c.id === projectCat[p.id])?.label}</p>
                    <div className="mt-3 grid h-28 place-items-center rounded-xl bg-white/25 px-2 text-center text-sm font-bold">{p.stats[0]}</div>
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-6"><Wave text="EVERY PROJECT STARTS WITH A REAL PROBLEM" dir={-1} /></div>
        </section>

        <section id="what" className="bg-[#fff3e1] pb-28 pt-4">
          <h2 className="px-6 text-2xl font-extrabold uppercase text-[#3b1d0f] md:px-16">what I do</h2>
          <div className="mt-6 flex cursor-grab gap-4 overflow-x-auto px-6 pb-4 md:px-16 [scrollbar-width:none]"
            onPointerDown={(e) => { drag.current = { on: true, x: e.clientX, sl: e.currentTarget.scrollLeft }; }}
            onPointerMove={(e) => { if (drag.current.on) e.currentTarget.scrollLeft = drag.current.sl - (e.clientX - drag.current.x); }}
            onPointerUp={() => (drag.current.on = false)} onPointerLeave={() => (drag.current.on = false)}>
            {services.map((s, k) => (
              <div key={s.t} data-svc className={`min-h-52 min-w-[230px] select-none rounded-2xl p-5 shadow-md ${s.ink ? "text-ink" : "text-white"}`} style={{ background: s.c }}>
                <span className="rounded bg-white/70 px-1.5 text-[10px] font-bold text-ink">[0{k + 1}]</span>
                <h3 className="mt-3 text-lg font-extrabold leading-tight">{s.t}</h3>
                <p className="mt-2 text-xs opacity-90">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="relative bg-[#c4122f] text-white">
          <Torn color="#c4122f" className="absolute -top-5 left-0" />
          <div className="mx-auto max-w-5xl px-6 pb-4 pt-16">
            <h2 data-rise className="text-4xl font-extrabold uppercase md:text-6xl">how it got made</h2>
            <p className="mt-1 text-sm italic opacity-80">(or, the journey so far)</p>
          </div>
          <div className="bg-[#efeae0]"><Torn color="#c4122f" flipped /></div>
          <div className="relative bg-[#efeae0] px-4 pb-20 pt-6 text-ink">
            <div className="relative mx-auto max-w-5xl">
              <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-14 w-full" aria-hidden><path d="M0,8 Q300,56 600,26 T1200,8" stroke="#8a6a4a" fill="none" strokeWidth="2" /></svg>
              <p className="absolute -top-2 left-2 hidden text-xs italic text-[#c4122f] md:block">flick me ↘</p>
              <div className="flex flex-wrap justify-center gap-4 pt-6 md:flex-nowrap">
                {journey.map((j, k) => {
                  const I = J[j.icon];
                  const [g1, g2] = polaGrad[k].split(",");
                  return (
                    <div key={j.n} data-pola onPointerEnter={(e) => swing(e.currentTarget)} onClick={() => setAct(k)} className="w-36 shrink-0 cursor-pointer" style={{ marginTop: [0, 14, 24, 18, 10, 0][k] }}>
                      <div className="sway origin-top" style={{ animationDelay: `${k * 0.3}s` }}>
                        <div className={`relative rounded-sm bg-white p-2 pb-3 shadow-lg ${act === k ? "ring-2 ring-[#c4122f]" : ""}`}>
                          <span className="absolute -top-2 left-1/2 h-3 w-12 -translate-x-1/2 bg-[#e8d9b5]/90" />
                          <div className="grid h-28 place-items-center" style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}><I size={38} className="text-white" /></div>
                          <p className={`mt-2 text-center text-xs italic ${act === k ? "text-[#c4122f]" : ""}`}>{j.n}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {journey.map((j, k) => (
                  <div data-rise key={j.n} className={`relative bg-[#fbf5e2] p-3 text-xs shadow ${act === k ? "border-b-2 border-[#c4122f]" : ""}`}>
                    <span className="absolute -top-2 left-1/2 h-3 w-12 -translate-x-1/2 bg-[#e8d9b5]/80" />
                    <b>{j.title}.</b> {j.date && <span className="text-ink/60">{j.date}. </span>}{j.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="book" className="relative overflow-hidden bg-[#efeae0] px-4 pb-28 pt-12 text-ink">
          <h2 data-rise className="text-center text-4xl font-extrabold uppercase text-[#3b1d0f] md:text-6xl">proud moments</h2>
          <p className="mt-1 text-center text-sm italic text-[#c4122f]">certificates, ranks and recognition</p>
          <Butterfly x="5%" y="30%" c1="#ff8a1f" c2="#8a4b12" /><Butterfly x="86%" y="20%" c1="#8fb4d9" c2="#3d6a95" />
          <Butterfly x="10%" y="70%" c1="#8fb4d9" c2="#3d6a95" /><Butterfly x="84%" y="66%" c1="#ff8a1f" c2="#8a4b12" />
          <div data-book className="relative mx-auto mt-8 w-[min(94vw,860px)]" style={{ perspective: 1400 }}>
            <div className="relative grid min-h-[280px] grid-cols-2 overflow-hidden rounded-lg border-[6px] border-[#7a0c22] bg-[#faf3e4] shadow-2xl">
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
              <div className="relative p-5 md:p-8">
                {a ? (<><span className="font-serif text-4xl text-[#c4122f]">“</span><h3 className="text-xl font-extrabold uppercase md:text-2xl">{a.name}</h3><p className="text-xs text-ink/60">{a.role}</p></>)
                  : (<><h3 className="mt-8 text-xl font-extrabold uppercase md:text-2xl">this page is blank</h3><p className="text-xs italic text-ink/60">on purpose. the next achievement could come from working together.</p></>)}
                <p className="absolute bottom-3 left-5 text-[10px] text-ink/40">{pg + 1} / {total}</p>
              </div>
              <div className="book-r p-5 md:p-8">
                {a ? (<><p className="text-sm italic leading-relaxed">{a.text}</p>{a.links?.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="mr-3 mt-3 inline-block text-xs underline hover:text-[#c4122f]">{l}</a>)}</>)
                  : (<><h3 className="text-xl font-extrabold uppercase md:text-2xl">now it is your turn</h3><p className="mt-2 text-sm">Tell me what you are building and where it is stuck. I answer within two days.</p>
                    <button onClick={() => leave(true)} className="mt-4 rounded-full bg-[#c4122f] px-4 py-2 text-xs text-white">write to Thrinath →</button></>)}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3 text-xs">
              <button onClick={() => turn(-1)} disabled={pg === 0} aria-label="Previous page" className="grid h-7 w-7 place-items-center rounded-full border border-ink/30 disabled:opacity-30">‹</button>
              {pg + 1} / {total}
              <button onClick={() => turn(1)} disabled={pg === total - 1} aria-label="Next page" className="grid h-7 w-7 place-items-center rounded-full border border-ink/30 disabled:opacity-30">›</button>
            </div>
            <div className="absolute -left-40 bottom-0 hidden w-28 -rotate-6 bg-white p-2 pb-4 shadow-lg lg:block">
              <span className="absolute -top-2 left-1/2 h-3 w-12 -translate-x-1/2 bg-[#e8d9b5]/90" />
              <div className="grid h-20 place-items-center bg-gradient-to-br from-[#22d3ee] to-[#1a8cf0]"><Rocket size={30} className="text-white" /></div>
              <p className="mt-1 text-center text-[11px] italic">launch day!</p>
            </div>
          </div>
        </section>

        <section id="contact" className="relative bg-[#efeae0]">
          <div className="relative bg-[#c4122f] px-6 pb-10 pt-8 text-white">
            <Torn color="#c4122f" className="absolute -top-5 left-0" />
            <div className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-3xl font-extrabold uppercase md:text-5xl">now, let&apos;s talk about your idea</h2>
              <p className="text-sm italic">keep scrolling, the desktop comes back</p>
            </div>
          </div>
          <div ref={end} className="float grid h-44 place-items-center bg-[#c4122f] text-3xl text-white">↓</div>
        </section>
      </div>
        </div>
      </div>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0" aria-hidden>
        <span className="absolute -left-2.5 -top-2.5 grid h-5 w-5 place-items-center rounded-full border-[1.5px] border-[#1a8cf0]"><i className="h-1 w-1 rounded-full bg-[#1a8cf0]" /></span>
      </div>

      {openCard && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/40 p-4" onPointerDown={() => setOpenCard(null)}>
          <div onPointerDown={(e) => e.stopPropagation()} className="w-[min(92vw,460px)] overflow-hidden rounded-xl bg-paper shadow-2xl">
            <div className="flex items-center gap-2 bg-[#ececec] px-3 py-2">
              <button aria-label="Close" onClick={() => setOpenCard(null)} className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff5f57] text-black/60"><X size={9} strokeWidth={3} /></button>
              <span className="mx-auto pr-6 text-xs text-ink/70">{openCard.title}</span>
            </div>
            <div className="space-y-3 p-5 text-sm">
              <p className="text-xs text-ink/60">{cats.find((c) => c.id === projectCat[openCard.id])?.label}, built at {openCard.builtAt}</p>
              <p>{openCard.summary}</p>
              <ul className="flex flex-wrap gap-1.5">{openCard.stats.map((s) => <li key={s} className="rounded-full bg-ink/10 px-2 py-0.5 text-xs">{s}</li>)}</ul>
              <p className="text-xs">
                {openCard.repo && <a className="underline hover:text-red" href={openCard.repo} target="_blank" rel="noreferrer">GitHub</a>}
                {openCard.live && <> · <a className="underline hover:text-red" href={openCard.live} target="_blank" rel="noreferrer">Live site</a></>}
              </p>
            </div>
          </div>
        </div>
      )}
      {menu && (
        <ul className="fixed z-[95] w-40 overflow-hidden rounded-lg bg-white/95 py-1 text-xs shadow-xl ring-1 ring-black/10" style={{ left: menu.x, top: menu.y }}>
          {[["Download CV", "/resume/Thrinath_Polanki_Resume.pdf"], ["LinkedIn", site.links.linkedin], ["GitHub", site.links.github], ["Trimitha", site.trimitha.site]].map(([l, h]) => (
            <li key={l}><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block px-3 py-1.5 hover:bg-[#1a73e8] hover:text-white">{l}</a></li>
          ))}
        </ul>
      )}
    </div>
  );
}
