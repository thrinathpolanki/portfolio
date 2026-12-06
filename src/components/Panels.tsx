"use client";
import { useEffect, useState } from "react";
import { FileIcon, FolderIcon } from "./Icons";
import { key } from "@/lib/sound";
import { site, type Status } from "@/content/site";

const badge: Record<Status, string> = { live: "Live", "in-development": "In development", upcoming: "Upcoming" };
const a = "underline underline-offset-2 hover:text-red";

export function About() {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <p className="text-base font-medium">{site.intro}</p>
      {site.bio.map((t) => <p key={t}>{t}</p>)}
      <h3 className="pt-2 font-semibold">Education</h3>
      <ul className="space-y-1">{site.education.map((e) => <li key={e.title}><b>{e.title}</b>, {e.place} ({e.when}) · {e.score}</li>)}</ul>
      <p><b>Interests:</b> {site.interests.join(", ")}</p>
      <p className="italic">{site.quote}</p>
    </div>
  );
}

export function Work() {
  return (
    <div className="space-y-4 text-sm">
      {site.projects.map((p) => (
        <article key={p.id} className="rounded-lg border border-ink/15 bg-white/60 p-3">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-xs text-ink/60">{p.category}, built at {p.builtAt}</p>
          <p className="mt-1">{p.summary}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">{p.stats.map((s) => <li key={s} className="rounded-full bg-ink/10 px-2 py-0.5 text-xs">{s}</li>)}</ul>
          <p className="mt-2 text-xs">
            {p.repo && <a className={a} href={p.repo} target="_blank" rel="noreferrer">GitHub</a>}
            {p.live && <> · <a className={a} href={p.live} target="_blank" rel="noreferrer">Live site</a></>}
          </p>
        </article>
      ))}
      <p className="text-xs text-ink/70"><b>Also built:</b> {site.alsoBuilt.map((x) => `${x.title} (${x.note})`).join("; ")}</p>
    </div>
  );
}

export function Trimitha() {
  const t = site.trimitha;
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trimitha/logo.png" alt="Trimitha logo" className="h-10 w-10 object-contain" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} />
        <div><h3 className="text-lg font-semibold text-brand">Trimitha</h3><p className="text-xs text-white/70">{t.tagline}</p></div>
      </div>
      <p><b className="text-brand">Mission.</b> {t.mission}</p>
      <p><b className="text-brand">Vision.</b> {t.vision}</p>
      <h4 className="font-semibold text-brand">Products</h4>
      <ul className="space-y-1">
        {t.products.map((p) => (
          <li key={p.name}>
            {p.url ? <a className="underline hover:text-brand" href={p.url} target="_blank" rel="noreferrer">{p.name}</a> : p.name}: {p.note}
            {p.status && <span className="ml-2 rounded-full border border-brand px-2 py-0.5 text-xs text-brand">{badge[p.status]}</span>}
          </li>
        ))}
      </ul>
      <h4 className="font-semibold text-brand">Milestones</h4>
      <ul className="space-y-1">{t.milestones.map((m) => <li key={m.title}>{m.date && <span className="text-white/60">{m.date}: </span>}{m.title}</li>)}</ul>
      <p className="border-l-2 border-brand pl-3 italic">{t.quote}</p>
      <p className="text-xs">{Object.entries(t.socials).map(([k, v], i) => <span key={k}>{i > 0 && " · "}<a className="underline hover:text-brand" href={v} target="_blank" rel="noreferrer">{k}</a></span>)}</p>
    </div>
  );
}

export function Cv() {
  const href = "/resume/Thrinath_Polanki_Resume.pdf";
  return (
    <div className="space-y-3 text-sm">
      <p>Thrinath Polanki, resume (PDF).</p>
      <p className="flex gap-3">
        <a className="rounded bg-ink px-3 py-1.5 text-white" href={href} target="_blank" rel="noreferrer">Open</a>
        <a className="rounded border border-ink px-3 py-1.5" href={href} download>Download</a>
      </p>
    </div>
  );
}

export function Compose() {
  const [s, setS] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setS("sending");
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      const j = await r.json().catch(() => ({}));
      setS(r.ok ? "ok" : "err");
      setMsg(r.ok ? "Message sent." : j.error ?? "Could not send.");
    } catch { setS("err"); setMsg("Network error. Email directly instead."); }
  }
  const f = "w-full rounded border border-ink/25 bg-white px-2 py-1.5";
  return (
    <div className="space-y-3 text-sm">
      <p>{site.replyTime}</p>
      <form onSubmit={submit} className="space-y-2">
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <label className="block">Name<input name="name" required className={f} /></label>
        <label className="block">Email<input name="email" type="email" required className={f} /></label>
        <label className="block">Message<textarea name="message" required rows={4} maxLength={4000} className={f} /></label>
        <button disabled={s === "sending"} className="rounded bg-red px-4 py-1.5 text-white disabled:opacity-60">{s === "sending" ? "Sending..." : "Send message"}</button>
        {s !== "idle" && s !== "sending" && <p role="status" className={s === "ok" ? "text-green-700" : "text-red"}>{msg}</p>}
      </form>
      <p><a className={a} href={`mailto:${site.email}`}>{site.email}</a> · <a className={a} href={`tel:+91${site.phone}`}>{site.phone}</a> · <a className={a} href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
    </div>
  );
}

export function Typed({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    // Fast typing: 2-3 characters per beat, one natural key sound per beat.
    let i = 0;
    let lastKey = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      if (i >= text.length) return;
      const chunk = text.slice(i, i + 2 + Math.floor(Math.random() * 2));
      i += chunk.length;
      setN(i);
      const last = chunk[chunk.length - 1];
      const now = performance.now();
      if (now - lastKey > 130) { lastKey = now; key(last === "\n" ? "Enter" : last, 0.4); } // slower and quieter than normal typing
      timer = setTimeout(next, chunk.includes("\n") ? 140 : 42 + Math.random() * 18);
    };
    timer = setTimeout(next, 250);
    return () => clearTimeout(timer);
  }, [text]);
  return <p className="min-h-40 whitespace-pre-wrap text-[13px] leading-relaxed">{text.slice(0, n)}<span className="animate-pulse">|</span></p>;
}

export function Todo() {
  const [done, setDone] = useState(site.todo.map((t) => t.done));
  return (
    <ul className="space-y-2 text-[13px]">
      {site.todo.map((t, i) => (
        <li key={t.text}>
          <label className="flex cursor-pointer items-start gap-2">
            <input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} className="mt-0.5 accent-[#1a8cf0]" />
            <span className={done[i] ? "text-ink/45 line-through" : ""}>{t.text}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

export function Finder({ onOpen }: { onOpen: (id: "about-txt" | "story") => void }) {
  return (
    <div className="text-[13px]">
      <div className="flex gap-6">
        <button onDoubleClick={() => onOpen("about-txt")} onClick={() => matchMedia("(pointer: coarse)").matches && onOpen("about-txt")} className="flex flex-col items-center gap-1"><FileIcon />About Me.txt</button>
        <button onDoubleClick={() => onOpen("story")} onClick={() => matchMedia("(pointer: coarse)").matches && onOpen("story")} className="flex flex-col items-center gap-1"><FolderIcon />The full story</button>
      </div>
      <p className="mt-4 text-xs text-ink/60">AI &amp; ML student, based in Proddatur. Open to internships and collaborations.</p>
    </div>
  );
}

export function ContactCard({ onNew }: { onNew: () => void }) {
  const rows: [string, string, string][] = [
    ["Instagram", "@thrinath.polanki", site.links.instagram],
    ["LinkedIn", "in/thrinathpolanki", site.links.linkedin],
    ["GitHub", "thrinathpolanki", site.links.github],
    ["X", "@thrinathpolanki", site.links.x],
    ["Phone", site.phone, `tel:+91${site.phone}`],
    ["Email", site.email, `mailto:${site.email}`],
  ];
  return (
    <div className="text-[13px]">
      <ul className="divide-y divide-ink/10">
        {rows.map(([k, v, h]) => (
          <li key={k}><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex justify-between py-2 hover:text-red"><b className="font-medium">{k}</b><span className="text-ink/60">{v}</span></a></li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-ink/60">Open to internships and collaborations</span>
        <button onClick={onNew} className="rounded-full bg-[#1a8cf0] px-3 py-1.5 text-xs text-white">New message</button>
      </div>
    </div>
  );
}
