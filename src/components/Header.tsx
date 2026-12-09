"use client";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { Emblem } from "./ui";
import { SITE, BEFORE_AFTER } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  ...(BEFORE_AFTER.length ? [{ href: "#before-after", label: "Before & After" }] : []),
  { href: "#estimator", label: "Load Estimator" },
  { href: "#area", label: "GTA Service Area" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <div className={`mx-auto flex max-w-7xl items-center gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 ${solid || open ? "bg-obsidian/75 backdrop-blur-xl hairline-dark shadow-[0_20px_50px_-30px_rgba(0,0,0,.8)]" : "bg-transparent"}`}>
        <a href="#top" className="flex items-center gap-3" aria-label="GTA Clear Junk Removal home">
          <Emblem />
          <span className="leading-none">
            <span className="display block text-[15px] font-extrabold tracking-[-0.01em] text-white">GTA CLEAR</span>
            <span className="block font-mono text-[10px] tracking-[0.22em] text-mute">JUNK REMOVAL</span>
          </span>
        </a>
        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[14px] font-medium text-slate-200 transition hover:text-white">{l.label}</a>
          ))}
        </nav>
        <a href={SITE.tel} className="tnum ml-auto hidden items-center gap-2 font-mono text-[13px] text-slate-100 md:flex lg:ml-4">
          <Phone className="h-4 w-4 text-emerald2" />{SITE.phoneDisplay}
        </a>
        <a href="#estimator" className="group hidden items-center gap-2 rounded-xl bg-emerald2 px-4 py-2.5 text-[14px] font-semibold text-obsidian transition hover:bg-[#34d399] sm:flex">
          Book same-day pickup <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
        <button className="ml-auto grid h-11 w-11 place-items-center rounded-xl text-white hairline-dark lg:hidden sm:ml-0" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl bg-obsidian/95 p-5 backdrop-blur-xl hairline-dark lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display block py-3 text-2xl font-bold text-white">{l.label}</a>
          ))}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a href={SITE.tel} className="tnum flex items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-white hairline-dark"><Phone className="h-4 w-4" />{SITE.phoneDisplay}</a>
            <a href="#estimator" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-emerald2 py-3.5 font-semibold text-obsidian">Book same-day pickup</a>
          </div>
        </div>
      )}
    </header>
  );
}
