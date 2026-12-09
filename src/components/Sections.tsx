"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, Copy, MapPin, Recycle, Star, Truck, X, ExternalLink } from "lucide-react";
import { EASE, Eyebrow, Reveal } from "./ui";
import { SERVICES, SITE, TABS, img, BEFORE_AFTER } from "@/lib/site";

export function CredStrip() {
  const items = [
    { icon: <Star className="h-5 w-5 fill-amber text-amber" />, top: `${SITE.rating} ★ client rated`, sub: `${SITE.reviews} Google reviews`, href: SITE.google },
    { icon: <Clock className="h-5 w-5 text-emerald" />, top: "Open 7 days", sub: "6:30 AM to 10:30 PM" },
    { icon: <MapPin className="h-5 w-5 text-emerald" />, top: "Mississauga HQ", sub: "92 Lakeshore Rd E" },
    { icon: <Truck className="h-5 w-5 text-emerald" />, top: "Full GTA coverage", sub: "Toronto to Markham" },
    { icon: <Recycle className="h-5 w-5 text-emerald" />, top: "We load, sweep and recycle", sub: "Donation sorting included" },
  ];
  return (
    <section aria-label="Why GTA Clear" className="border-b border-black/[.07] bg-surface">
      <div className="no-scrollbar mx-auto flex max-w-7xl overflow-x-auto px-5 lg:px-8">
        {items.map((it, i) => {
          const body = (
            <div className={`flex min-w-[220px] flex-1 items-center gap-3 py-6 pr-6 ${i ? "pl-6 border-l border-black/[.07]" : ""}`}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-canvas hairline">{it.icon}</span>
              <span><span className="display block text-[15px] font-bold">{it.top}</span><span className="block text-[13px] text-ink2">{it.sub}</span></span>
            </div>
          );
          return it.href ? <a key={it.top} href={it.href} target="_blank" rel="noopener" className="flex-1 transition hover:bg-canvas">{body}</a> : <div key={it.top} className="flex-1">{body}</div>;
        })}
      </div>
    </section>
  );
}

export function Services({ onPick }: { onPick: (load: number) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = SERVICES.filter((s) => tab === "all" || s.cat === tab || (tab === "furniture" && s.cat === "sameday"));
  const cur = SERVICES.find((s) => s.id === open);

  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <Reveal>
        <Eyebrow>Services</Eyebrow>
        <h2 className="display mt-5 max-w-3xl text-[clamp(36px,5vw,64px)] font-extrabold leading-[1]">Whatever's in the way, we take it away.</h2>
      </Reveal>
      <Reveal delay={0.05} className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`relative shrink-0 rounded-full px-4 py-2.5 text-[14px] font-medium transition ${tab === t.id ? "text-white" : "text-ink2 hover:text-ink hairline bg-surface"}`}>
            {tab === t.id && <motion.span layoutId="svc-pill" className="absolute inset-0 rounded-full bg-obsidian" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </Reveal>
      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.button
              layout key={s.id} onClick={() => setOpen(s.id)}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5, ease: EASE }}
              className="group overflow-hidden rounded-3xl bg-surface text-left hairline transition hover:border-emerald/40 hover:shadow-[0_24px_60px_-30px_rgba(5,150,105,.45)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={img(s.img, 900, 560)} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" />
              </div>
              <div className="p-6">
                <h3 className="display text-[21px] font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink2">{s.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-emerald">See what we take <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {cur && (
          <motion.div className="fixed inset-0 z-[60] flex justify-end bg-obsidian/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} data-lenis-prevent>
            <motion.aside
              role="dialog" aria-label={cur.title}
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.55, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-md overflow-y-auto bg-surface p-7 shadow-2xl"
            >
              <button onClick={() => setOpen(null)} className="ml-auto grid h-10 w-10 place-items-center rounded-xl hairline" aria-label="Close"><X className="h-5 w-5" /></button>
              <Eyebrow>Scope and what we take</Eyebrow>
              <h3 className="display mt-4 text-3xl font-extrabold leading-tight">{cur.title}</h3>
              <ul className="mt-6 space-y-3">
                {cur.takes.map((t) => <li key={t} className="flex gap-3 text-[15px]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />{t}</li>)}
              </ul>
              <div className="mt-6 space-y-3 rounded-2xl bg-canvas p-5 text-[14px] text-ink2 hairline">
                <p className="flex gap-3"><Recycle className="h-5 w-5 shrink-0 text-emerald" />Donation and recycling sorting on every job.</p>
                <p className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-emerald" />Sweep-up included. {cur.extra}</p>
              </div>
              <button onClick={() => { onPick(cur.load); setOpen(null); setTimeout(() => document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" }), 250); }}
                className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian py-4 font-semibold text-white transition hover:bg-black">
                Select in Load Estimator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function BeforeAfter() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(50);
  if (!BEFORE_AFTER.length) return null;
  const p = BEFORE_AFTER[i];
  return (
    <section id="before-after" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Eyebrow>Before and after</Eyebrow>
      <div className="mt-6 flex flex-wrap gap-2">
        {BEFORE_AFTER.map((b, k) => <button key={b.label} onClick={() => setI(k)} className={`rounded-full px-4 py-2 text-sm ${k === i ? "bg-obsidian text-white" : "hairline bg-surface"}`}>{b.label}</button>)}
      </div>
      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl hairline">
        <Image src={p.after} alt={`${p.label}, after`} fill className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Image src={p.before} alt={`${p.label}, before`} fill className="object-cover" /></div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }} />
      </div>
    </section>
  );
}

export function Coverage() {
  const [copied, setCopied] = useState(false);
  return (
    <section id="area" className="relative overflow-hidden bg-obsidian text-white">
      <div className="absolute inset-0 opacity-40"><Image src={img("photo-1778040160517-55eb48b93c24", 1800, 1000)} alt="" fill sizes="100vw" className="object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/30" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
        <Reveal>
          <Eyebrow dark>Mississauga and the GTA</Eyebrow>
          <h2 className="display mt-5 text-[clamp(36px,5vw,64px)] font-extrabold leading-[1]">Based in Port Credit. Hauling across the GTA.</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {SITE.areas.map((a) => <span key={a} className="rounded-full bg-white/5 px-4 py-2 text-[14px] backdrop-blur hairline-dark transition hover:border-emerald2/60 hover:bg-emerald2/10">{a}</span>)}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <div className="rounded-3xl bg-white/[.06] p-7 backdrop-blur-xl hairline-dark">
            <p className="font-mono text-[11px] tracking-[0.18em] text-emerald2">HEADQUARTERS</p>
            <p className="display mt-3 text-2xl font-bold leading-snug">{SITE.address}</p>
            <div className="tnum mt-5 flex items-center gap-3 font-mono text-[14px] text-slate-300"><Clock className="h-4 w-4 text-amber" />Mon–Sun · {SITE.hoursMono}</div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button onClick={() => { navigator.clipboard?.writeText(SITE.address).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }); }}
                className="flex items-center justify-center gap-2 rounded-xl py-3.5 text-[14px] font-semibold hairline-dark transition hover:bg-white/5">
                {copied ? <Check className="h-4 w-4 text-emerald2" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy address"}
              </button>
              <a href={SITE.directions} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-xl bg-emerald2 py-3.5 text-[14px] font-semibold text-obsidian transition hover:bg-[#34d399]">Get directions <ExternalLink className="h-4 w-4" /></a>
            </div>
            <a href={SITE.google} target="_blank" rel="noopener" className="mt-4 flex items-center justify-center gap-2 text-[14px] text-slate-300 transition hover:text-white"><Star className="h-4 w-4 fill-amber text-amber" />View on Google · {SITE.rating} from {SITE.reviews} reviews</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
