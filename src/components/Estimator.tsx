"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Check, Copy, MessageSquare, Phone } from "lucide-react";
import { EASE, Eyebrow, Reveal } from "./ui";
import { LOADS, MATERIALS, SITE } from "@/lib/site";

const WINDOWS = ["Today, same-day dispatch", "Tomorrow", "Specific date"] as const;

export default function Estimator({ load, setLoad }: { load: number; setLoad: (n: number) => void }) {
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [win, setWin] = useState<(typeof WINDOWS)[number]>(WINDOWS[0]);
  const [date, setDate] = useState("");
  const [area, setArea] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [ios, setIos] = useState(false);
  useEffect(() => { setIos(/iPhone|iPad|iPod/i.test(navigator.userAgent)); }, []);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  const L = LOADS[load];
  const brief = useMemo(() => [
    "GTA Clear pickup request",
    `Load: ${L.label} (ballpark $${L.range[0]}–$${L.range[1]} CAD)`,
    `Material: ${material}`,
    `When: ${win === "Specific date" ? date || "date to confirm" : win} (between 6:30 AM and 10:30 PM)`,
    `Area: ${area || "to confirm"}`,
    photo ? "Photo: attaching it to this text" : "Photo: none yet",
  ].join("\n"), [L, material, win, date, area, photo]);
  const sms = `sms:${SITE.smsNumber}${ios ? "&" : "?"}body=${encodeURIComponent(brief)}`;

  const chip = (on: boolean) => `rounded-xl px-4 py-3 text-left text-[14px] font-medium transition ${on ? "bg-obsidian text-white" : "bg-surface text-ink hairline hover:border-emerald/50"}`;

  return (
    <section id="estimator" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <Eyebrow>Truck-volume load estimator</Eyebrow>
          <h2 className="display mt-5 max-w-3xl text-[clamp(36px,5vw,64px)] font-extrabold leading-[1]">Build your pickup brief in 30 seconds.</h2>
          <p className="mt-5 max-w-2xl text-[17px] text-ink2">Pick how much truck you need, what it is and when. You get a ballpark range and a brief you can text us with a photo.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal className="rounded-3xl bg-canvas p-6 hairline sm:p-8">
            <p className="font-mono text-[12px] tracking-[0.16em] text-ink2">01 · TRUCK LOAD SIZE</p>
            <div className="mt-5 rounded-2xl bg-obsidian p-5 sm:p-7">
              <svg viewBox="0 0 640 260" className="w-full" aria-hidden="true">
                <defs><clipPath id="bed"><rect x="40" y="40" width="380" height="160" rx="8" /></clipPath></defs>
                <g clipPath="url(#bed)">
                  <motion.rect x="40" y="40" height="160" fill="url(#fillg)" initial={false} animate={{ width: 380 * L.fill }} transition={{ duration: 0.7, ease: EASE }} />
                </g>
                <defs><linearGradient id="fillg" x1="0" x2="1"><stop offset="0" stopColor="#059669" /><stop offset="1" stopColor="#10B981" /></linearGradient></defs>
                <rect x="30" y="30" width="400" height="180" rx="12" fill="none" stroke="#F8FAFC" strokeWidth="4" />
                <path d="M430 80h96l50 62v68H430z" fill="none" stroke="#F8FAFC" strokeWidth="4" strokeLinejoin="round" />
                <path d="M452 98h62l32 40h-94z" fill="rgba(248,250,252,.1)" stroke="#F8FAFC" strokeWidth="3" />
                <path d="M18 210h600" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                {[120, 500].map((cx) => <g key={cx}><circle cx={cx} cy="226" r="26" fill="#090E11" stroke="#F8FAFC" strokeWidth="4" /><circle cx={cx} cy="226" r="8" fill="#F59E0B" /></g>)}
              </svg>
              <div className="tnum mt-3 flex items-baseline justify-between font-mono text-white">
                <span className="text-[13px] text-mute">{Math.round(L.fill * 100)}% of a 16-yard truck</span>
                <span className="text-2xl font-bold text-emerald2">${L.range[0]}–${L.range[1]}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {LOADS.map((l, i) => (
                <button key={l.id} onClick={() => setLoad(i)} className={`relative rounded-xl py-3 font-mono text-[13px] font-bold transition ${i === load ? "text-white" : "bg-surface text-ink hairline"}`} aria-pressed={i === load}>
                  {i === load && <motion.span layoutId="load-pill" className="absolute inset-0 rounded-xl bg-obsidian" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{l.short}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-[14px] text-ink2"><b className="text-ink">{L.label}.</b> {L.eg}</p>

            <p className="mt-8 font-mono text-[12px] tracking-[0.16em] text-ink2">02 · MATERIAL</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">{MATERIALS.map((m) => <button key={m} onClick={() => setMaterial(m)} className={chip(m === material)}>{m}</button>)}</div>

            <p className="mt-8 font-mono text-[12px] tracking-[0.16em] text-ink2">03 · PICKUP WINDOW</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">{WINDOWS.map((w) => <button key={w} onClick={() => setWin(w)} className={chip(w === win)}>{w}</button>)}</div>
            {win === "Specific date" && <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-3 w-full rounded-xl bg-surface px-4 py-3 hairline" aria-label="Pickup date" />}

            <p className="mt-8 font-mono text-[12px] tracking-[0.16em] text-ink2">04 · PHOTO AND AREA (OPTIONAL)</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-surface px-4 py-3 hairline transition hover:border-emerald/50">
                {photo ? <img src={photo} alt="Your photo of the pile" className="h-10 w-10 rounded-lg object-cover" /> : <Camera className="h-5 w-5 text-emerald" />}
                <span className="text-[14px]">{photo ? "Photo added" : "Snap the pile"}</span>
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
              </label>
              <input value={area} onChange={(e) => setArea(e.target.value)} placeholder="City or postal code" className="rounded-xl bg-surface px-4 py-3 text-[14px] hairline" aria-label="City or postal code" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-obsidian p-7 text-white">
              <p className="font-mono text-[11px] tracking-[0.18em] text-emerald2">PRELIMINARY ESTIMATE</p>
              <p className="tnum display mt-3 text-5xl font-extrabold">${L.range[0]}–${L.range[1]}</p>
              <p className="mt-2 text-[13px] text-mute">CAD ballpark. Final price confirmed on site before we load.</p>
              <pre className="tnum mt-6 whitespace-pre-wrap rounded-2xl bg-white/[.04] p-4 font-mono text-[12.5px] leading-relaxed text-slate-300 hairline-dark">{brief}</pre>
              <div className="mt-5 grid gap-2.5">
                <a href={sms} className="flex items-center justify-center gap-2 rounded-xl bg-emerald2 py-3.5 font-semibold text-obsidian transition hover:bg-[#34d399]"><MessageSquare className="h-4 w-4" />Text photo and brief</a>
                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={() => navigator.clipboard?.writeText(brief).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); })} className="flex items-center justify-center gap-2 rounded-xl py-3.5 text-[14px] font-semibold hairline-dark transition hover:bg-white/5">
                    {copied ? <Check className="h-4 w-4 text-emerald2" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy brief"}
                  </button>
                  <a href={SITE.tel} className="flex items-center justify-center gap-2 rounded-xl py-3.5 text-[14px] font-semibold hairline-dark transition hover:bg-white/5"><Phone className="h-4 w-4" />Call dispatch</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
