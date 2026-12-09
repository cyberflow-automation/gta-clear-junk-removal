"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Estimator from "@/components/Estimator";
import { BeforeAfter, Coverage, CredStrip, Services } from "@/components/Sections";
import { Emblem } from "@/components/ui";
import { SITE } from "@/lib/site";
import { Phone, MessageSquare } from "lucide-react";

export default function Page() {
  const [load, setLoad] = useState(2);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CredStrip />
        <Services onPick={setLoad} />
        <BeforeAfter />
        <Estimator load={load} setLoad={setLoad} />
        <Coverage />
      </main>
      <footer className="bg-obsidian pb-28 pt-16 text-slate-300 md:pb-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3"><Emblem /><span className="display text-lg font-extrabold text-white">{SITE.name}</span></div>
            <p className="mt-4 max-w-sm text-[14px]">Same-day residential, commercial and estate junk hauling across Mississauga and the Greater Toronto Area.</p>
          </div>
          <div className="tnum space-y-2 font-mono text-[13px]">
            <p className="text-white">DISPATCH</p>
            <a className="block hover:text-white" href={SITE.tel}>{SITE.phoneDisplay}</a>
            <p>Mon–Sun · {SITE.hoursMono}</p>
          </div>
          <div className="space-y-2 text-[14px]">
            <p className="font-mono text-[13px] text-white">VISIT</p>
            <p>{SITE.address}</p>
            <a className="block text-emerald2 hover:text-white" href={SITE.google} target="_blank" rel="noopener">View on Google</a>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl px-5 text-[12px] text-slate-500 lg:px-8">© 2026 GTA Clear Junk Removal. Photos are illustrative.</p>
      </footer>
      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-2xl bg-obsidian/80 p-2 backdrop-blur-xl hairline-dark md:hidden">
        <a href={`sms:${SITE.smsNumber}`} className="flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold text-white hairline-dark"><MessageSquare className="h-4 w-4" />Text</a>
        <a href={SITE.tel} className="flex items-center justify-center gap-2 rounded-xl bg-emerald2 py-3 text-[14px] font-semibold text-obsidian"><Phone className="h-4 w-4" />Call now</a>
      </div>
    </>
  );
}
