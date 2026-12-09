"use client";
import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Emblem({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#090E11" stroke="#10B981" strokeOpacity=".5" />
      <path d="M11 24.5 20 12l9 12.5" fill="none" stroke="#10B981" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 28.5h13" stroke="#F8FAFC" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="20" cy="20.5" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.18em] ${dark ? "text-emerald2" : "text-emerald"}`}>
      <span className={`h-px w-7 ${dark ? "bg-emerald2" : "bg-emerald"}`} />
      {children}
    </p>
  );
}
