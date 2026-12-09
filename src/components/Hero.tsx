"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, Star } from "lucide-react";
import { EASE } from "./ui";
import { SITE, img } from "@/lib/site";

const lines = ["Clear junk.", "Clear space.", "Same day."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-obsidian pb-16 pt-32 text-white sm:pt-36">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_30%_30%,#000,transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-emerald2/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-amber/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div>
          <motion.a
            href={SITE.google} target="_blank" rel="noopener"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}
            className="tnum inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-white/5 px-4 py-2 font-mono text-[11.5px] tracking-[0.08em] text-slate-200 backdrop-blur hairline-dark transition hover:bg-white/10"
          >
            <span className="flex items-center gap-1.5 text-amber"><Star className="h-3.5 w-3.5 fill-amber" />{SITE.rating} RATED</span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-2"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald2 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald2" /></span>OPEN 6:30 AM – 10:30 PM</span>
            <span className="text-slate-500">•</span>
            <span>MISSISSAUGA & GTA</span>
          </motion.a>

          <h1 className="display mt-7 text-[clamp(48px,8.4vw,112px)] font-extrabold leading-[0.92]">
            {lines.map((l, i) => (
              <span key={l} className="-mb-[0.1em] block overflow-hidden pb-[0.14em]">
                <motion.span
                  className={`block ${i === 1 ? "text-emerald2" : ""}`}
                  initial={{ y: "105%", clipPath: "inset(0 0 100% 0)" }}
                  animate={{ y: "0%", clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.12 + i * 0.1 }}
                >{l}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-slate-300 sm:text-[19px]">
            Residential, commercial and estate junk hauling across Mississauga and the GTA. We load it, sweep up, and sort for donation and recycling, 7 days a week.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.6 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#estimator" className="group inline-flex items-center gap-2 rounded-xl bg-emerald2 px-6 py-4 font-semibold text-obsidian shadow-[0_18px_40px_-16px_rgba(16,185,129,.8)] transition hover:bg-[#34d399]">
              Get a load estimate <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={SITE.tel} className="tnum inline-flex items-center gap-2 rounded-xl px-6 py-4 font-mono text-[15px] text-white hairline-dark transition hover:bg-white/5">
              <Phone className="h-4 w-4 text-emerald2" />{SITE.phoneDisplay}
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          className="relative aspect-[4/4.4] overflow-hidden rounded-[28px] hairline-dark">
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image src={img("photo-1630699144919-681cf308ae82", 1100, 1210)} alt="A bright, empty room with clean wood floors after a cleanout" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 rounded-2xl bg-obsidian/60 p-4 backdrop-blur-xl hairline-dark">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-emerald2">DISPATCH 7 DAYS</p>
              <p className="tnum mt-1 font-mono text-2xl font-bold text-white">{SITE.hoursMono}</p>
            </div>
            <a href={SITE.tel} aria-label={`Call ${SITE.phoneDisplay}`} className="grid h-12 w-12 place-items-center rounded-xl bg-emerald2 text-obsidian transition hover:bg-[#34d399]"><Phone className="h-5 w-5" /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
